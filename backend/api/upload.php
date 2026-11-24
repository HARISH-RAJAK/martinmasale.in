<?php
// backend/api/upload.php
require_once dirname(__DIR__) . '/config/cors.php';
require_once dirname(__DIR__) . '/helpers/auth.php';

// Require admin authentication for file uploads
AuthHelper::requireAdmin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(false, 'Only POST requests allowed', null, 405);
}

if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
    jsonResponse(false, 'कोई फ़ाइल प्राप्त नहीं हुई या अपलोड में त्रुटि हुई।', null, 400);
}

$file = $_FILES['file'];
$uploadDir = dirname(__DIR__) . '/uploads/';

if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

// Allowed extensions & mime types
$allowedTypes = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
    'image/gif'  => 'gif',
];

$finfo = finfo_open(FILEINFO_MIME_TYPE);
$mimeType = finfo_file($finfo, $file['tmp_name']);
finfo_close($finfo);

if (!array_key_exists($mimeType, $allowedTypes)) {
    jsonResponse(false, 'अमान्य फ़ाइल प्रकार! केवल JPG, PNG, WEBP मान्य हैं।', null, 400);
}

// Max 10MB
if ($file['size'] > 10 * 1024 * 1024) {
    jsonResponse(false, 'फ़ाइल का साइज़ 10MB से अधिक नहीं होना चाहिए।', null, 400);
}

$extension = $allowedTypes[$mimeType];
$safeFileName = 'martin_' . date('Ymd_His') . '_' . bin2hex(random_bytes(4)) . '.' . $extension;
$targetPath = $uploadDir . $safeFileName;

if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
    jsonResponse(false, 'फ़ाइल सहेजने में विफल। कृपया फोल्डर अनुमतियाँ जांचें।', null, 500);
}

// Build public URL
$uploadBase = env('UPLOAD_BASE_URL', '/backend/uploads');
$fileUrl = rtrim($uploadBase, '/') . '/' . $safeFileName;

jsonResponse(true, 'फ़ाइल सफलतापूर्वक अपलोड हो गई!', [
    'url' => $fileUrl,
    'filename' => $safeFileName,
    'size' => $file['size'],
    'mime' => $mimeType
]);
