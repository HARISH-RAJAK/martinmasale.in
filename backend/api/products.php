<?php
// backend/api/products.php
require_once dirname(__DIR__) . '/config/cors.php';
require_once dirname(__DIR__) . '/config/db.php';
require_once dirname(__DIR__) . '/helpers/auth.php';
require_once dirname(__DIR__) . '/helpers/media.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = Database::getConnection();

// Helper to hydrate full product with variants and images
function hydrateProduct(PDO $db, array $prod): array {
    // Variants
    $vStmt = $db->prepare("SELECT * FROM product_variants WHERE product_id = :pid ORDER BY sort_order ASC, price ASC");
    $vStmt->execute([':pid' => $prod['id']]);
    $prod['variants'] = $vStmt->fetchAll();

    // Images
    $iStmt = $db->prepare("SELECT * FROM product_images WHERE product_id = :pid ORDER BY is_primary DESC, sort_order ASC");
    $iStmt->execute([':pid' => $prod['id']]);
    $prod['images'] = $iStmt->fetchAll();

    // Primary image fallback
    $prod['image'] = !empty($prod['images']) ? $prod['images'][0]['image_url'] : '/packets/red-chilli-powder.png';

    // Parse features json
    if (!empty($prod['features']) && is_string($prod['features'])) {
        $decoded = json_decode($prod['features'], true);
        $prod['features'] = is_array($decoded) ? $decoded : [];
    } else if (empty($prod['features'])) {
        $prod['features'] = [];
    }

    return $prod;
}

// GET: All products or single product by id/slug
if ($method === 'GET') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
    $slug = $_GET['slug'] ?? null;
    $categoryId = isset($_GET['category_id']) ? (int)$_GET['category_id'] : null;
    $subcategoryId = isset($_GET['subcategory_id']) ? (int)$_GET['subcategory_id'] : null;
    $includeInactive = isset($_GET['all']) && $_GET['all'] === 'true';

    if ($id || $slug) {
        $sql = "SELECT p.*, c.name_hindi as category_name_hindi, c.name_english as category_name_english,
                s.name_hindi as subcategory_name_hindi, s.name_english as subcategory_name_english
                FROM products p
                LEFT JOIN categories c ON p.category_id = c.id
                LEFT JOIN subcategories s ON p.subcategory_id = s.id
                WHERE " . ($id ? "p.id = :id" : "p.slug = :slug");
        
        $stmt = $db->prepare($sql);
        $stmt->execute($id ? [':id' => $id] : [':slug' => $slug]);
        $product = $stmt->fetch();

        if (!$product) {
            jsonResponse(false, 'उत्पाद नहीं मिला।', null, 404);
        }

        jsonResponse(true, 'Product fetched', hydrateProduct($db, $product));
    }

    // List products
    $sql = "SELECT p.*, c.name_hindi as category_name_hindi, c.name_english as category_name_english,
            s.name_hindi as subcategory_name_hindi, s.name_english as subcategory_name_english
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            LEFT JOIN subcategories s ON p.subcategory_id = s.id
            WHERE 1=1";
    
    $params = [];
    if (!$includeInactive) {
        $sql .= " AND p.is_active = 1";
    }
    if ($categoryId) {
        $sql .= " AND p.category_id = :cat_id";
        $params[':cat_id'] = $categoryId;
    }
    if ($subcategoryId) {
        $sql .= " AND p.subcategory_id = :sub_id";
        $params[':sub_id'] = $subcategoryId;
    }

    $sql .= " ORDER BY p.id ASC";

    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    $rawProducts = $stmt->fetchAll();

    $products = [];
    foreach ($rawProducts as $p) {
        $products[] = hydrateProduct($db, $p);
    }

    jsonResponse(true, 'Products fetched', $products);
}

// POST: Create Product (Admin only)
if ($method === 'POST') {
    AuthHelper::requireAdmin();
    $data = getJsonInput();

    $nameHindi = trim($data['name_hindi'] ?? '');
    $nameEnglish = trim($data['name_english'] ?? '');
    $slug = trim($data['slug'] ?? '');
    $categoryId = !empty($data['category_id']) ? (int)$data['category_id'] : null;
    $subcategoryId = !empty($data['subcategory_id']) ? (int)$data['subcategory_id'] : null;
    $tag = trim($data['tag'] ?? '');
    $rating = (float)($data['rating'] ?? 5.0);
    $reviewCount = (int)($data['review_count'] ?? 0);
    $shortDesc = trim($data['short_desc'] ?? '');
    $fullDesc = trim($data['full_desc'] ?? '');
    $features = isset($data['features']) ? json_encode($data['features'], JSON_UNESCAPED_UNICODE) : '[]';
    $ingredients = trim($data['ingredients'] ?? '');
    $howToUse = trim($data['how_to_use'] ?? '');
    $fssaiNumber = trim($data['fssai_number'] ?? '10020051003421');
    $shelfLife = trim($data['shelf_life'] ?? '12 महीने');
    $isFeatured = isset($data['is_featured']) ? (int)$data['is_featured'] : 1;
    $isActive = isset($data['is_active']) ? (int)$data['is_active'] : 1;

    if (empty($nameHindi) || empty($nameEnglish)) {
        jsonResponse(false, 'कृपया उत्पाद का हिंदी व अंग्रेज़ी दोनों नाम दर्ज करें।', null, 400);
    }

    if (empty($slug)) {
        $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $nameEnglish)));
    }

    $chk = $db->prepare("SELECT id FROM products WHERE slug = :slug");
    $chk->execute([':slug' => $slug]);
    if ($chk->fetch()) {
        $slug .= '-' . time();
    }

    $db->beginTransaction();
    try {
        $stmt = $db->prepare("INSERT INTO products (slug, name_hindi, name_english, category_id, subcategory_id, tag, rating, review_count, short_desc, full_desc, features, ingredients, how_to_use, fssai_number, shelf_life, is_featured, is_active)
                              VALUES (:slug, :hindi, :english, :cat_id, :sub_id, :tag, :rating, :rev_count, :s_desc, :f_desc, :features, :ingredients, :how_to, :fssai, :shelf, :featured, :active)");
        
        $stmt->execute([
            ':slug' => $slug,
            ':hindi' => $nameHindi,
            ':english' => $nameEnglish,
            ':cat_id' => $categoryId,
            ':sub_id' => $subcategoryId,
            ':tag' => $tag,
            ':rating' => $rating,
            ':rev_count' => $reviewCount,
            ':s_desc' => $shortDesc,
            ':f_desc' => $fullDesc,
            ':features' => $features,
            ':ingredients' => $ingredients,
            ':how_to' => $howToUse,
            ':fssai' => $fssaiNumber,
            ':shelf' => $shelfLife,
            ':featured' => $isFeatured,
            ':active' => $isActive,
        ]);

        $productId = $db->lastInsertId();

        // Insert variants (Gram / Weight / Price)
        if (!empty($data['variants']) && is_array($data['variants'])) {
            $vStmt = $db->prepare("INSERT INTO product_variants (product_id, weight, price, mrp, in_stock, sort_order) 
                                   VALUES (:pid, :weight, :price, :mrp, :in_stock, :sort)");
            $sort = 1;
            foreach ($data['variants'] as $v) {
                if (!empty($v['weight']) && isset($v['price'])) {
                    $vStmt->execute([
                        ':pid' => $productId,
                        ':weight' => trim($v['weight']),
                        ':price' => (float)$v['price'],
                        ':mrp' => (float)($v['mrp'] ?? $v['price']),
                        ':in_stock' => isset($v['in_stock']) ? (int)$v['in_stock'] : (isset($v['inStock']) ? (int)$v['inStock'] : 1),
                        ':sort' => $sort++
                    ]);
                }
            }
        }

        // Insert images (multi-images)
        if (!empty($data['images']) && is_array($data['images'])) {
            $iStmt = $db->prepare("INSERT INTO product_images (product_id, image_url, is_primary, sort_order) 
                                   VALUES (:pid, :url, :is_primary, :sort)");
            $imgSort = 1;
            foreach ($data['images'] as $img) {
                $url = is_string($img) ? $img : ($img['image_url'] ?? '');
                if (!empty($url)) {
                    $iStmt->execute([
                        ':pid' => $productId,
                        ':url' => $url,
                        ':is_primary' => ($imgSort === 1) ? 1 : 0,
                        ':sort' => $imgSort++
                    ]);
                }
            }
        }

        $db->commit();
        jsonResponse(true, 'उत्पाद सफलतापूर्वक जोड़ा गया!', ['id' => $productId, 'slug' => $slug]);
    } catch (Exception $e) {
        $db->rollBack();
        jsonResponse(false, 'उत्पाद जोड़ने में त्रुटि: ' . $e->getMessage(), null, 500);
    }
}

// PUT: Update Product (Admin only)
if ($method === 'PUT') {
    AuthHelper::requireAdmin();
    $data = getJsonInput();
    $id = (int)($data['id'] ?? 0);

    if ($id <= 0) {
        jsonResponse(false, 'अमान्य उत्पाद आईडी।', null, 400);
    }

    $nameHindi = trim($data['name_hindi'] ?? '');
    $nameEnglish = trim($data['name_english'] ?? '');
    $slug = trim($data['slug'] ?? '');
    $categoryId = !empty($data['category_id']) ? (int)$data['category_id'] : null;
    $subcategoryId = !empty($data['subcategory_id']) ? (int)$data['subcategory_id'] : null;
    $tag = trim($data['tag'] ?? '');
    $rating = (float)($data['rating'] ?? 5.0);
    $reviewCount = (int)($data['review_count'] ?? 0);
    $shortDesc = trim($data['short_desc'] ?? '');
    $fullDesc = trim($data['full_desc'] ?? '');
    $features = isset($data['features']) ? json_encode($data['features'], JSON_UNESCAPED_UNICODE) : '[]';
    $ingredients = trim($data['ingredients'] ?? '');
    $howToUse = trim($data['how_to_use'] ?? '');
    $fssaiNumber = trim($data['fssai_number'] ?? '10020051003421');
    $shelfLife = trim($data['shelf_life'] ?? '12 महीने');
    $isFeatured = isset($data['is_featured']) ? (int)$data['is_featured'] : 1;
    $isActive = isset($data['is_active']) ? (int)$data['is_active'] : 1;

    $db->beginTransaction();
    try {
        $stmt = $db->prepare("UPDATE products SET 
                              name_hindi = :hindi,
                              name_english = :english,
                              slug = :slug,
                              category_id = :cat_id,
                              subcategory_id = :sub_id,
                              tag = :tag,
                              rating = :rating,
                              review_count = :rev_count,
                              short_desc = :s_desc,
                              full_desc = :f_desc,
                              features = :features,
                              ingredients = :ingredients,
                              how_to_use = :how_to,
                              fssai_number = :fssai,
                              shelf_life = :shelf,
                              is_featured = :featured,
                              is_active = :active
                              WHERE id = :id");

        $stmt->execute([
            ':hindi' => $nameHindi,
            ':english' => $nameEnglish,
            ':slug' => $slug,
            ':cat_id' => $categoryId,
            ':sub_id' => $subcategoryId,
            ':tag' => $tag,
            ':rating' => $rating,
            ':rev_count' => $reviewCount,
            ':s_desc' => $shortDesc,
            ':f_desc' => $fullDesc,
            ':features' => $features,
            ':ingredients' => $ingredients,
            ':how_to' => $howToUse,
            ':fssai' => $fssaiNumber,
            ':shelf' => $shelfLife,
            ':featured' => $isFeatured,
            ':active' => $isActive,
            ':id' => $id
        ]);

        // Re-sync variants if provided
        if (isset($data['variants']) && is_array($data['variants'])) {
            $db->prepare("DELETE FROM product_variants WHERE product_id = :pid")->execute([':pid' => $id]);
            $vStmt = $db->prepare("INSERT INTO product_variants (product_id, weight, price, mrp, in_stock, sort_order) 
                                   VALUES (:pid, :weight, :price, :mrp, :in_stock, :sort)");
            $sort = 1;
            foreach ($data['variants'] as $v) {
                if (!empty($v['weight']) && isset($v['price'])) {
                    $vStmt->execute([
                        ':pid' => $id,
                        ':weight' => trim($v['weight']),
                        ':price' => (float)$v['price'],
                        ':mrp' => (float)($v['mrp'] ?? $v['price']),
                        ':in_stock' => isset($v['in_stock']) ? (int)$v['in_stock'] : (isset($v['inStock']) ? (int)$v['inStock'] : 1),
                        ':sort' => $sort++
                    ]);
                }
            }
        }

        // Re-sync images if provided
        if (isset($data['images']) && is_array($data['images'])) {
            $oldImgStmt = $db->prepare("SELECT image_url FROM product_images WHERE product_id = :pid");
            $oldImgStmt->execute([':pid' => $id]);
            $oldImages = $oldImgStmt->fetchAll(PDO::FETCH_COLUMN);

            $db->prepare("DELETE FROM product_images WHERE product_id = :pid")->execute([':pid' => $id]);
            $iStmt = $db->prepare("INSERT INTO product_images (product_id, image_url, is_primary, sort_order) 
                                   VALUES (:pid, :url, :is_primary, :sort)");
            $imgSort = 1;
            foreach ($data['images'] as $img) {
                $url = is_string($img) ? $img : ($img['image_url'] ?? '');
                if (!empty($url)) {
                    $iStmt->execute([
                        ':pid' => $id,
                        ':url' => $url,
                        ':is_primary' => ($imgSort === 1) ? 1 : 0,
                        ':sort' => $imgSort++
                    ]);
                }
            }

            foreach ($oldImages as $oldUrl) {
                deleteUnusedUploadedFile($db, $oldUrl);
            }
        }

        $db->commit();
        jsonResponse(true, 'Product updated successfully!');
    } catch (Exception $e) {
        $db->rollBack();
        jsonResponse(false, 'अपडेट करने में त्रुटि: ' . $e->getMessage(), null, 500);
    }
}

// DELETE: Remove Product (Admin only)
if ($method === 'DELETE') {
    AuthHelper::requireAdmin();
    $id = (int)($_GET['id'] ?? 0);

    if ($id <= 0) {
        jsonResponse(false, 'अमान्य आईडी।', null, 400);
    }

    $imgStmt = $db->prepare("SELECT image_url FROM product_images WHERE product_id = :id");
    $imgStmt->execute([':id' => $id]);
    $oldImages = $imgStmt->fetchAll(PDO::FETCH_COLUMN);

    $stmt = $db->prepare("DELETE FROM products WHERE id = :id");
    $stmt->execute([':id' => $id]);

    foreach ($oldImages as $oldUrl) {
        deleteUnusedUploadedFile($db, $oldUrl);
    }

    jsonResponse(true, 'Product deleted successfully!');
}

jsonResponse(false, 'Method not allowed', null, 405);
