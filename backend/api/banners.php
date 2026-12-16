<?php
// backend/api/banners.php
require_once dirname(__DIR__) . '/config/cors.php';
require_once dirname(__DIR__) . '/config/db.php';
require_once dirname(__DIR__) . '/helpers/auth.php';
require_once dirname(__DIR__) . '/helpers/media.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = Database::getConnection();

// Self-heal: ensure mobile_image_url column exists on existing Hostinger installations
try {
    $colCheck = $db->query("SHOW COLUMNS FROM `banners` LIKE 'mobile_image_url'")->fetch();
    if (!$colCheck) {
        $db->exec("ALTER TABLE `banners` ADD COLUMN `mobile_image_url` VARCHAR(255) DEFAULT NULL AFTER `image_url`");
    }
} catch (Exception $e) {
    // Ignore if table check fails
}

// GET: All or filtered by banner_type
if ($method === 'GET') {
    $type = $_GET['type'] ?? null;
    $includeInactive = isset($_GET['all']) && $_GET['all'] === 'true';

    $sql = "SELECT * FROM banners WHERE 1=1";
    $params = [];

    if ($type) {
        $sql .= " AND banner_type = :type";
        $params[':type'] = $type;
    }
    if (!$includeInactive) {
        $sql .= " AND is_active = 1";
    }

    $sql .= " ORDER BY sort_order ASC, id ASC";

    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    $banners = $stmt->fetchAll();

    jsonResponse(true, 'Banners fetched successfully', $banners);
}

// POST: Add new banner (Admin only)
if ($method === 'POST') {
    AuthHelper::requireAdmin();
    $data = getJsonInput();

    $title = trim($data['title'] ?? '');
    $imageUrl = trim($data['image_url'] ?? '');
    $mobileImageUrl = trim($data['mobile_image_url'] ?? '');
    $linkUrl = trim($data['link_url'] ?? '#');
    $bannerType = trim($data['banner_type'] ?? 'hero');
    $sortOrder = (int)($data['sort_order'] ?? 0);
    $isActive = isset($data['is_active']) ? (int)$data['is_active'] : 1;

    if (empty($title) || empty($imageUrl)) {
        jsonResponse(false, 'कृपया बैनर का शीर्षक और इमेज यूआरएल दर्ज करें।', null, 400);
    }

    $stmt = $db->prepare("INSERT INTO banners (title, image_url, mobile_image_url, link_url, banner_type, sort_order, is_active)
                          VALUES (:title, :img, :mobile_img, :link, :type, :sort, :active)");
    $stmt->execute([
        ':title' => $title,
        ':img' => $imageUrl,
        ':mobile_img' => $mobileImageUrl ?: null,
        ':link' => $linkUrl,
        ':type' => $bannerType,
        ':sort' => $sortOrder,
        ':active' => $isActive
    ]);

    jsonResponse(true, 'बैनर सफलतापूर्वक जोड़ा गया!', ['id' => $db->lastInsertId()]);
}

// PUT: Update banner (Admin only)
if ($method === 'PUT') {
    AuthHelper::requireAdmin();
    $data = getJsonInput();
    $id = (int)($data['id'] ?? 0);

    if ($id <= 0) {
        jsonResponse(false, 'अमान्य बैनर आईडी।', null, 400);
    }

    $title = trim($data['title'] ?? '');
    $imageUrl = trim($data['image_url'] ?? '');
    $mobileImageUrl = trim($data['mobile_image_url'] ?? '');
    $linkUrl = trim($data['link_url'] ?? '#');
    $bannerType = trim($data['banner_type'] ?? 'hero');
    $sortOrder = (int)($data['sort_order'] ?? 0);
    $isActive = isset($data['is_active']) ? (int)$data['is_active'] : 1;

    $prevStmt = $db->prepare("SELECT image_url, mobile_image_url FROM banners WHERE id = :id");
    $prevStmt->execute([':id' => $id]);
    $prev = $prevStmt->fetch();

    $stmt = $db->prepare("UPDATE banners SET 
                          title = :title, 
                          image_url = :img, 
                          mobile_image_url = :mobile_img,
                          link_url = :link, 
                          banner_type = :type, 
                          sort_order = :sort, 
                          is_active = :active 
                          WHERE id = :id");
    $stmt->execute([
        ':title' => $title,
        ':img' => $imageUrl,
        ':mobile_img' => $mobileImageUrl ?: null,
        ':link' => $linkUrl,
        ':type' => $bannerType,
        ':sort' => $sortOrder,
        ':active' => $isActive,
        ':id' => $id
    ]);

    if ($prev) {
        if (!empty($prev['image_url']) && $prev['image_url'] !== $imageUrl) {
            deleteUnusedUploadedFile($db, $prev['image_url']);
        }
        if (!empty($prev['mobile_image_url']) && $prev['mobile_image_url'] !== $mobileImageUrl) {
            deleteUnusedUploadedFile($db, $prev['mobile_image_url']);
        }
    }

    jsonResponse(true, 'Banner updated successfully!');
}

// DELETE: Remove banner (Admin only)
if ($method === 'DELETE') {
    AuthHelper::requireAdmin();
    $id = (int)($_GET['id'] ?? 0);

    if ($id <= 0) {
        jsonResponse(false, 'अमान्य आईडी।', null, 400);
    }

    $prevStmt = $db->prepare("SELECT image_url, mobile_image_url FROM banners WHERE id = :id");
    $prevStmt->execute([':id' => $id]);
    $prev = $prevStmt->fetch();

    $stmt = $db->prepare("DELETE FROM banners WHERE id = :id");
    $stmt->execute([':id' => $id]);

    if ($prev) {
        deleteUnusedUploadedFile($db, $prev['image_url'] ?? null);
        deleteUnusedUploadedFile($db, $prev['mobile_image_url'] ?? null);
    }

    jsonResponse(true, 'Banner deleted successfully!');
}

jsonResponse(false, 'Method not allowed', null, 405);
