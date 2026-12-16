<?php
// backend/helpers/media.php
// Safely removes uploaded files in backend/uploads/ when no longer referenced in DB.

function deleteUnusedUploadedFile(PDO $db, ?string $url): void {
    if (empty($url) || strpos($url, '/backend/uploads/') === false) {
        return;
    }

    $path = parse_url($url, PHP_URL_PATH) ?: $url;
    $filename = basename($path);
    if (empty($filename) || strpos($filename, 'martin_') !== 0) {
        return;
    }

    // Check if any active table row still references this uploaded filename
    $likePattern = '%' . $filename;

    $checks = [
        [
            'sql' => "SELECT COUNT(*) FROM banners WHERE image_url LIKE :p1 OR mobile_image_url LIKE :p2",
            'params' => [':p1' => $likePattern, ':p2' => $likePattern],
        ],
        [
            'sql' => "SELECT COUNT(*) FROM categories WHERE image_url LIKE :p",
            'params' => [':p' => $likePattern],
        ],
        [
            'sql' => "SELECT COUNT(*) FROM product_images WHERE image_url LIKE :p",
            'params' => [':p' => $likePattern],
        ],
    ];

    foreach ($checks as $check) {
        try {
            $stmt = $db->prepare($check['sql']);
            $stmt->execute($check['params']);
            if ((int)$stmt->fetchColumn() > 0) {
                return;
            }
        } catch (Exception $e) {
            // If check query fails, avoid deleting to be safe
            return;
        }
    }

    $uploadsDir = realpath(dirname(__DIR__) . '/uploads');
    if (!$uploadsDir) {
        return;
    }

    $targetFile = $uploadsDir . DIRECTORY_SEPARATOR . $filename;
    if (is_file($targetFile)) {
        @unlink($targetFile);
    }
}
