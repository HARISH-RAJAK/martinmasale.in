<?php
// backend/api/subcategories.php
require_once dirname(__DIR__) . '/config/cors.php';
require_once dirname(__DIR__) . '/config/db.php';
require_once dirname(__DIR__) . '/helpers/auth.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = Database::getConnection();

// GET: All or filtered by category_id
if ($method === 'GET') {
    $categoryId = isset($_GET['category_id']) ? (int)$_GET['category_id'] : null;
    $includeInactive = isset($_GET['all']) && $_GET['all'] === 'true';

    $sql = "SELECT s.*, c.name_hindi as category_name_hindi, c.name_english as category_name_english,
            (SELECT COUNT(*) FROM products p WHERE p.subcategory_id = s.id) as product_count
            FROM subcategories s
            JOIN categories c ON s.category_id = c.id
            WHERE 1=1";

    $params = [];
    if ($categoryId) {
        $sql .= " AND s.category_id = :cat_id";
        $params[':cat_id'] = $categoryId;
    }
    if (!$includeInactive) {
        $sql .= " AND s.is_active = 1";
    }

    $sql .= " ORDER BY s.sort_order ASC, s.id ASC";

    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    $subcategories = $stmt->fetchAll();

    jsonResponse(true, 'Subcategories fetched successfully', $subcategories);
}

// POST: Add subcategory (Admin only)
if ($method === 'POST') {
    AuthHelper::requireAdmin();
    $data = getJsonInput();

    $categoryId = (int)($data['category_id'] ?? 0);
    $nameHindi = trim($data['name_hindi'] ?? '');
    $nameEnglish = trim($data['name_english'] ?? '');
    $slug = trim($data['slug'] ?? '');
    $sortOrder = (int)($data['sort_order'] ?? 0);
    $isActive = isset($data['is_active']) ? (int)$data['is_active'] : 1;

    if ($categoryId <= 0 || empty($nameHindi) || empty($nameEnglish)) {
        jsonResponse(false, 'कृपया मुख्य कैटेगरी, हिंदी नाम व अंग्रेज़ी नाम चुनें।', null, 400);
    }

    if (empty($slug)) {
        $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $nameEnglish)));
    }

    $chkStmt = $db->prepare("SELECT id FROM subcategories WHERE slug = :slug");
    $chkStmt->execute([':slug' => $slug]);
    if ($chkStmt->fetch()) {
        $slug .= '-' . time();
    }

    $stmt = $db->prepare("INSERT INTO subcategories (category_id, name_hindi, name_english, slug, sort_order, is_active)
                          VALUES (:cat_id, :hindi, :english, :slug, :sort, :active)");
    $stmt->execute([
        ':cat_id' => $categoryId,
        ':hindi' => $nameHindi,
        ':english' => $nameEnglish,
        ':slug' => $slug,
        ':sort' => $sortOrder,
        ':active' => $isActive
    ]);

    jsonResponse(true, 'सब-कैटेगरी सफलतापूर्वक जोड़ी गई!', ['id' => $db->lastInsertId()]);
}

// PUT: Update subcategory (Admin only)
if ($method === 'PUT') {
    AuthHelper::requireAdmin();
    $data = getJsonInput();
    $id = (int)($data['id'] ?? 0);
    $categoryId = (int)($data['category_id'] ?? 0);
    $nameHindi = trim($data['name_hindi'] ?? '');
    $nameEnglish = trim($data['name_english'] ?? '');
    $slug = trim($data['slug'] ?? '');
    $sortOrder = (int)($data['sort_order'] ?? 0);
    $isActive = isset($data['is_active']) ? (int)$data['is_active'] : 1;

    if ($id <= 0 || $categoryId <= 0 || empty($nameHindi) || empty($nameEnglish)) {
        jsonResponse(false, 'अमान्य डेटा। कृपया सभी फ़ील्ड्स भरें।', null, 400);
    }

    $stmt = $db->prepare("UPDATE subcategories SET 
                          category_id = :cat_id, 
                          name_hindi = :hindi, 
                          name_english = :english, 
                          slug = :slug, 
                          sort_order = :sort, 
                          is_active = :active 
                          WHERE id = :id");
    $stmt->execute([
        ':cat_id' => $categoryId,
        ':hindi' => $nameHindi,
        ':english' => $nameEnglish,
        ':slug' => $slug,
        ':sort' => $sortOrder,
        ':active' => $isActive,
        ':id' => $id
    ]);

    jsonResponse(true, 'सब-कैटेगरी अपडेट हो गई!');
}

// DELETE: Remove subcategory (Admin only)
if ($method === 'DELETE') {
    AuthHelper::requireAdmin();
    $id = (int)($_GET['id'] ?? 0);

    if ($id <= 0) {
        jsonResponse(false, 'अमान्य आईडी।', null, 400);
    }

    $stmt = $db->prepare("DELETE FROM subcategories WHERE id = :id");
    $stmt->execute([':id' => $id]);

    jsonResponse(true, 'सब-कैटेगरी हटा दी गई!');
}

jsonResponse(false, 'Method not allowed', null, 405);
