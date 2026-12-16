<?php
// backend/api/categories.php
require_once dirname(__DIR__) . '/config/cors.php';
require_once dirname(__DIR__) . '/config/db.php';
require_once dirname(__DIR__) . '/helpers/auth.php';
require_once dirname(__DIR__) . '/helpers/media.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = Database::getConnection();

// GET: Public or Admin fetch
if ($method === 'GET') {
    $includeInactive = isset($_GET['all']) && $_GET['all'] === 'true';

    $sql = "SELECT c.*, 
            (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id) as product_count,
            (SELECT COUNT(*) FROM subcategories s WHERE s.category_id = c.id) as subcategory_count
            FROM categories c";
    if (!$includeInactive) {
        $sql .= " WHERE c.is_active = 1";
    }
    $sql .= " ORDER BY c.sort_order ASC, c.id ASC";

    $stmt = $db->query($sql);
    $categories = $stmt->fetchAll();

    // Optionally attach subcategories
    if (isset($_GET['with_subcategories'])) {
        foreach ($categories as &$cat) {
            $subStmt = $db->prepare("SELECT * FROM subcategories WHERE category_id = :cat_id AND is_active = 1 ORDER BY sort_order ASC");
            $subStmt->execute([':cat_id' => $cat['id']]);
            $cat['subcategories'] = $subStmt->fetchAll();
        }
    }

    jsonResponse(true, 'Categories fetched successfully', $categories);
}

// POST: Add new category (Admin only)
if ($method === 'POST') {
    AuthHelper::requireAdmin();
    $data = getJsonInput();

    $nameHindi = trim($data['name_hindi'] ?? '');
    $nameEnglish = trim($data['name_english'] ?? '');
    $slug = trim($data['slug'] ?? '');
    $imageUrl = trim($data['image_url'] ?? '');
    $description = trim($data['description'] ?? '');
    $sortOrder = (int)($data['sort_order'] ?? 0);
    $isActive = isset($data['is_active']) ? (int)$data['is_active'] : 1;

    if (empty($nameHindi) || empty($nameEnglish)) {
        jsonResponse(false, 'कृपया हिंदी और अंग्रेज़ी दोनों नाम दर्ज करें।', null, 400);
    }

    if (empty($slug)) {
        $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $nameEnglish)));
    }

    // Check slug uniqueness
    $chkStmt = $db->prepare("SELECT id FROM categories WHERE slug = :slug");
    $chkStmt->execute([':slug' => $slug]);
    if ($chkStmt->fetch()) {
        $slug .= '-' . time();
    }

    $stmt = $db->prepare("INSERT INTO categories (name_hindi, name_english, slug, image_url, description, sort_order, is_active) 
                          VALUES (:hindi, :english, :slug, :img, :desc, :sort, :active)");
    $stmt->execute([
        ':hindi' => $nameHindi,
        ':english' => $nameEnglish,
        ':slug' => $slug,
        ':img' => $imageUrl,
        ':desc' => $description,
        ':sort' => $sortOrder,
        ':active' => $isActive
    ]);

    $newId = $db->lastInsertId();
    jsonResponse(true, 'कैटेगरी सफलतापूर्वक जोड़ी गई!', ['id' => $newId, 'name_hindi' => $nameHindi]);
}

// PUT: Update category (Admin only)
if ($method === 'PUT') {
    AuthHelper::requireAdmin();
    $data = getJsonInput();
    $id = (int)($data['id'] ?? 0);

    if ($id <= 0) {
        jsonResponse(false, 'अमान्य कैटेगरी आईडी।', null, 400);
    }

    $nameHindi = trim($data['name_hindi'] ?? '');
    $nameEnglish = trim($data['name_english'] ?? '');
    $slug = trim($data['slug'] ?? '');
    $imageUrl = trim($data['image_url'] ?? '');
    $description = trim($data['description'] ?? '');
    $sortOrder = (int)($data['sort_order'] ?? 0);
    $isActive = isset($data['is_active']) ? (int)$data['is_active'] : 1;

    $stmt = $db->prepare("UPDATE categories SET 
                          name_hindi = :hindi, 
                          name_english = :english, 
                          slug = :slug, 
                          image_url = :img, 
                          description = :desc, 
                          sort_order = :sort, 
                          is_active = :active 
                          WHERE id = :id");
    $stmt->execute([
        ':hindi' => $nameHindi,
        ':english' => $nameEnglish,
        ':slug' => $slug,
        ':img' => $imageUrl,
        ':desc' => $description,
        ':sort' => $sortOrder,
        ':active' => $isActive,
        ':id' => $id
    ]);

    jsonResponse(true, 'कैटेगरी अपडेट हो गई!');
}

// DELETE: Remove category (Admin only)
if ($method === 'DELETE') {
    AuthHelper::requireAdmin();
    $id = (int)($_GET['id'] ?? 0);

    if ($id <= 0) {
        jsonResponse(false, 'अमान्य आईडी।', null, 400);
    }

    $prevStmt = $db->prepare("SELECT image_url FROM categories WHERE id = :id");
    $prevStmt->execute([':id' => $id]);
    $prev = $prevStmt->fetch();

    $stmt = $db->prepare("DELETE FROM categories WHERE id = :id");
    $stmt->execute([':id' => $id]);

    if ($prev) {
        deleteUnusedUploadedFile($db, $prev['image_url'] ?? null);
    }

    jsonResponse(true, 'Category deleted successfully!');
}

jsonResponse(false, 'Method not allowed', null, 405);
