-- =====================================================================
-- DATABASE SCHEMA: Martin Masale (मार्टिन मसाले)
-- Compatible with Hostinger / cPanel / Localhost phpMyAdmin
-- =====================================================================

-- Note: On Hostinger / cPanel, database is already created and selected.
-- Just execute the table creation and seed data queries below:

-- ---------------------------------------------------------------------
-- 1. Table: admins
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `admins` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 2. Table: categories
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name_hindi` VARCHAR(100) NOT NULL,
  `name_english` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(100) NOT NULL UNIQUE,
  `image_url` VARCHAR(255) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `sort_order` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 3. Table: subcategories
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `subcategories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `category_id` INT NOT NULL,
  `name_hindi` VARCHAR(100) NOT NULL,
  `name_english` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(100) NOT NULL UNIQUE,
  `sort_order` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 4. Table: products
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `products` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `slug` VARCHAR(120) NOT NULL UNIQUE,
  `name_hindi` VARCHAR(150) NOT NULL,
  `name_english` VARCHAR(150) NOT NULL,
  `category_id` INT DEFAULT NULL,
  `subcategory_id` INT DEFAULT NULL,
  `tag` VARCHAR(60) DEFAULT NULL,
  `rating` DECIMAL(2,1) DEFAULT 5.0,
  `review_count` INT DEFAULT 0,
  `short_desc` TEXT DEFAULT NULL,
  `full_desc` LONGTEXT DEFAULT NULL,
  `features` JSON DEFAULT NULL,
  `ingredients` TEXT DEFAULT NULL,
  `how_to_use` TEXT DEFAULT NULL,
  `fssai_number` VARCHAR(30) DEFAULT '10020051003421',
  `shelf_life` VARCHAR(60) DEFAULT '12 महीने',
  `is_featured` TINYINT(1) DEFAULT 1,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL,
  FOREIGN KEY (`subcategory_id`) REFERENCES `subcategories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 5. Table: product_variants (Grams / Weights and Prices)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `product_variants` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `product_id` INT NOT NULL,
  `weight` VARCHAR(40) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  `mrp` DECIMAL(10,2) NOT NULL,
  `in_stock` TINYINT(1) DEFAULT 1,
  `sort_order` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 6. Table: product_images
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `product_images` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `product_id` INT NOT NULL,
  `image_url` VARCHAR(255) NOT NULL,
  `is_primary` TINYINT(1) DEFAULT 0,
  `sort_order` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 7. Table: banners (Hero Sliders, Promo Banners, Strips)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `banners` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(150) NOT NULL,
  `image_url` VARCHAR(255) NOT NULL,
  `mobile_image_url` VARCHAR(255) DEFAULT NULL,
  `link_url` VARCHAR(255) DEFAULT '#',
  `banner_type` VARCHAR(50) DEFAULT 'hero',
  `sort_order` INT DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- SEED DATA: Default Admin, Categories, Subcategories, Products, Banners
-- =====================================================================

-- Default Admin Account (Username: admin, Password: password123)
-- Password hash generated with password_hash('password123', PASSWORD_BCRYPT)
INSERT INTO `admins` (`username`, `password_hash`, `email`) VALUES
('admin', '$2y$10$wI4f06Y.B9/XN1T5b7fN1u0kQyU10q69wU0c9R44Q5e2fCq1eZ4fK', 'admin@martinmasale.com')
ON DUPLICATE KEY UPDATE `username`=`username`;

-- Seed Categories
INSERT INTO `categories` (`id`, `name_hindi`, `name_english`, `slug`, `image_url`, `sort_order`, `is_active`) VALUES
(1, 'पिसे मसाले', 'Ground Spices', 'ground-spices', '/categories/lalmirch.png', 1, 1),
(2, 'मिश्रित व शाही मसाले', 'Blended Spices', 'blended-spices', '/categories/garam.png', 2, 1),
(3, 'खड़े व साबुत मसाले', 'Whole Spices', 'whole-spices', '/categories/dhaniya.png', 3, 1)
ON DUPLICATE KEY UPDATE `name_hindi`=VALUES(`name_hindi`);

-- Seed Subcategories
INSERT INTO `subcategories` (`id`, `category_id`, `name_hindi`, `name_english`, `slug`, `sort_order`, `is_active`) VALUES
(1, 1, 'दैनिक पिसे मसाले', 'Daily Ground Spices', 'daily-ground-spices', 1, 1),
(2, 1, 'प्रीमियम हल्दी व मिर्च', 'Premium Chilli & Turmeric', 'premium-chilli-turmeric', 2, 1),
(3, 2, 'शाही सब्जी मसाले', 'Shahi Sabji Masale', 'shahi-sabji-masale', 1, 1),
(4, 2, 'स्पेशल करी व नॉन-वेज मसाले', 'Special Curry & Meat Masale', 'special-curry-meat-masale', 2, 1)
ON DUPLICATE KEY UPDATE `name_hindi`=VALUES(`name_hindi`);

-- Seed Products
INSERT INTO `products` (`id`, `slug`, `name_hindi`, `name_english`, `category_id`, `subcategory_id`, `tag`, `rating`, `review_count`, `short_desc`, `full_desc`, `features`, `ingredients`, `how_to_use`, `fssai_number`, `shelf_life`, `is_featured`, `is_active`) VALUES
(1, 'lal-mirch-powder', 'मार्टिन तीखी लाल मिर्च पाउडर', 'Martin Royal Red Chilli Powder', 1, 2, 'बेस्टसेलर', 4.9, 184,
 'चुनिंदा गुंटूर मिर्चों से तैयार, प्राकृतिक तीखापन और गहरा लाल रंग। बिना किसी कृत्रिम रंग या मिलावट के।',
 'मार्टिन लाल मिर्च पाउडर पारंपरिक रूप से चुनी गई सर्वश्रेष्ठ मिर्चियों को धीमी गति से कूटकर तैयार किया जाता है। इसकी विशेष ग्राइंडिंग तकनीक मिर्च के प्राकृतिक आवश्यक तेलों को सुरक्षित रखती है।',
 '[\"100% प्राकृतिक और बिना मिलावट\", \"कोई कृत्रिम रंग या केमिकल नहीं (No Added Colors)\", \"कोल्ड-प्रेस्ड ग्राइंडिंग से प्राकृतिक तेल सुरक्षित\", \"FSSAI प्रमाणित और लैब टेस्टेड\"]',
 '100% शुद्ध साबुत लाल मिर्च (Whole Red Chillies)',
 'दाल, सब्ज़ी, करी या मैरिनेशन में स्वादानुसार ½ से 1 छोटा चम्मच डालें।',
 '10020051003421', 'पैकिंग की तारीख से 12 महीने', 1, 1),

(2, 'dhaniya-powder', 'मार्टिन सुगंधित धनिया पाउडर', 'Martin Aromatic Coriander Powder', 1, 1, 'प्राकृतिक सुगंध', 4.8, 142,
 'मध्य भारत के उच्च श्रेणी साबुत धनिए से निर्मित, ताजगी और महक से भरपूर।',
 'मार्टिन धनिया पाउडर खास तरह से चुने गए सुगंधित धनिया के बीजों से तैयार किया जाता है। इसकी हल्की मिठास और खुशबू व्यंजनों में अनूठा गाढ़ापन घोल देती है।',
 '[\"ताज़ा भुने हुए धनिए की भीनी महक\", \"ग्रेवी को गाढ़ा और स्वादिष्ट बनाता है\", \"पाचन क्रिया के लिए उत्तम और ठंडा मसाला\", \"फाइबर और एंटी-ऑक्सीडेंट्स से भरपूर\"]',
 '100% शुद्ध साबुत धनिया बीज (Whole Coriander Seeds)',
 'सब्जी या दाल बनाते समय हल्दी और मिर्च के साथ 1 से 2 चम्मच धनिया पाउडर डालें।',
 '10020051003421', 'पैकिंग की तारीख से 12 महीने', 1, 1),

(3, 'haldi-powder', 'मार्टिन शुद्ध सेलम हल्दी पाउडर', 'Martin Pure Salem Turmeric Powder', 1, 2, 'उच्च करक्यूमिन', 4.9, 215,
 '3%+ प्राकृतिक करक्यूमिन युक्त सेलम हल्दी, स्वास्थ्य और सुनहरे रंग का संगम।',
 'मार्टिन हल्दी पाउडर में पाई जाती है भारतीय सेलम हल्दी की असली शक्ति। बिना किसी पॉलिश या मिलावट के, यह हल्दी आपके भोजन को देती है शुद्ध सुनहरा रंग।',
 '[\"3% से अधिक प्राकृतिक करक्यूमिन (Curcumin Rich)\", \"बिना किसी लेड या आर्टिफिशियल पॉलिश के\", \"दूध में हल्दी या रोजाना खाना बनाने के लिए सर्वोत्तम\", \"एंटी-इन्फ्लेमेटरी और औषधीय गुणों से युक्त\"]',
 '100% शुद्ध हल्दी की गांठें (Pure Turmeric Rhizomes)',
 'दैनिक भोजन में ½ छोटा चम्मच या गर्म दूध में ¼ चम्मच डालकर सेवन करें।',
 '10020051003421', 'पैकिंग की तारीख से 18 महीने', 1, 1),

(4, 'garam-masala', 'मार्टिन शाही गरम मसाला', 'Martin Shahi Garam Masala', 2, 3, '16 साबुत मसाले', 5.0, 268,
 'लौंग, इलायची, दालचीनी व जावित्री सहित 16 खड़े मसालों का शाही मिश्रण।',
 'मार्टिन शाही गरम मसाला हमारी 1990 से चली आ रही गुप्त पारंपरिक रेसिपी पर आधारित है। 16 दुर्लभ खड़े मसालों को सटीक अनुपात में धीमी आंच पर भूनकर पीसा जाता है।',
 '[\"16 दुर्लभ खड़े मसालों का जादुई संतुलन\", \"छोटी इलायची, बड़ी इलायची, लौंग व चक्रफूल युक्त\", \"खाने के अंत में छिड़कने से दोगुना होता है स्वाद\", \"शाही पनीर, छोले और पुलाव के लिए अनिवार्य\"]',
 'धनिया, जीरा, काली मिर्च, लौंग, दालचीनी, तेजपत्ता, बड़ी इलायची, छोटी इलायची, जावित्री, जायफल, सौंफ, चक्रफूल, कसूरी मेथी।',
 'सब्जी, दाल या बिरयानी तैयार होने से 2 मिनट पहले आधा चम्मच छिड़कें और ढक दें।',
 '10020051003421', 'पैकिंग की तारीख से 12 महीने', 1, 1),

(5, 'kitchen-king-masala', 'मार्टिन किचन किंग मसाला', 'Martin All-in-One Kitchen King Masala', 2, 3, 'हर सब्जी की जान', 4.8, 176,
 'सूखी या तरीदार किसी भी सब्जी को दे रेस्टोरेंट जैसा रिच स्वाद और रंगत।',
 'किचन किंग मसाला भारतीय रसोई का सर्वगुण संपन्न मसाला है। एक चम्मच मार्टिन किचन किंग मसाला साधारण घरेलू सब्जी को भी होटल जैसी स्पेशल डिश में बदल देता है।',
 '[\"सर्व-उद्देश्यीय सब्जी मसाला\", \"संतुलित चटपटापन और रिच ग्रेवी फ्लेवर\", \"प्याज-लहसुन युक्त व सात्विक दोनों तरह के भोजन के लिए उपयुक्त\", \"स्वादिष्ट और आसान कुकिंग\"]',
 'धनिया, जीरा, हल्दी, लाल मिर्च, अमचूर, काली मिर्च, सौंठ, दालचीनी, कसूरी मेथी, हींग, नमक।',
 'सब्जी मसाला भूनते समय 1 बड़ा चम्मच किचन किंग मसाला डालें और अच्छी तरह पकाएं।',
 '10020051003421', 'पैकिंग की तारीख से 12 महीने', 1, 1),

(6, 'meat-masala', 'मार्टिन स्पेशल मीट मसाला', 'Martin Special Meat & Curry Masala', 2, 4, 'पारंपरिक ज़ायका', 4.9, 198,
 'मटन, चिकन और करी के लिए पारंपरिक गाढ़ापन, तीखापन और सौंधी महक।',
 'मार्टिन मीट मसाला विशेष रूप से नॉन-वेज प्रेमियों और तरीदार स्पाइसी व्यंजनों के लिए तैयार किया गया है। तेजपत्ता, जावित्री, कस्तूरी मेथी का यह खास मेल है।',
 '[\"मीट को बनाए कोमल, रसीला और लजीज\", \"ढाबा और पुरानी दिल्ली स्टाइल रिच ग्रेवी\", \"शुद्ध शाकाहारी सामग्री से तैयार (Pure Vegetarian Ingredients)\", \"कड़क तीखापन और खुशबूदार तड़का\"]',
 'धनिया, जीरा, लाल मिर्च, काली मिर्च, लौंग, जावित्री, दालचीनी, सौंठ, लहसुन पाउडर, प्याज पाउडर, कसूरी मेथी।',
 'ग्रेवी में मीट या चिकन भूनते समय 2 चम्मच मार्टिन मीट मसाला डालकर धीमी आंच पर पकाएं।',
 '10020051003421', 'पैकिंग की तारीख से 12 महीने', 1, 1)
ON DUPLICATE KEY UPDATE `slug`=VALUES(`slug`);

-- Seed Product Variants
INSERT INTO `product_variants` (`product_id`, `weight`, `price`, `mrp`, `in_stock`, `sort_order`) VALUES
(1, '100g', 48.00, 60.00, 1, 1),
(1, '200g', 92.00, 115.00, 1, 2),
(1, '500g', 220.00, 270.00, 1, 3),
(1, '1kg', 420.00, 520.00, 1, 4),
(2, '100g', 42.00, 55.00, 1, 1),
(2, '200g', 80.00, 100.00, 1, 2),
(2, '500g', 190.00, 240.00, 1, 3),
(2, '1kg', 360.00, 450.00, 1, 4),
(3, '100g', 45.00, 58.00, 1, 1),
(3, '200g', 85.00, 110.00, 1, 2),
(3, '500g', 200.00, 255.00, 1, 3),
(3, '1kg', 380.00, 480.00, 1, 4),
(4, '50g', 55.00, 70.00, 1, 1),
(4, '100g', 105.00, 130.00, 1, 2),
(4, '200g', 200.00, 250.00, 1, 3),
(4, '500g', 480.00, 590.00, 1, 4),
(5, '50g', 48.00, 60.00, 1, 1),
(5, '100g', 92.00, 115.00, 1, 2),
(5, '200g', 175.00, 220.00, 1, 3),
(5, '500g', 420.00, 510.00, 1, 4),
(6, '50g', 52.00, 65.00, 1, 1),
(6, '100g', 98.00, 125.00, 1, 2),
(6, '200g', 190.00, 240.00, 1, 3),
(6, '500g', 460.00, 570.00, 1, 4);

-- Seed Product Primary Images
INSERT INTO `product_images` (`product_id`, `image_url`, `is_primary`, `sort_order`) VALUES
(1, '/categories/lalmirch.png', 1, 1),
(2, '/categories/dhaniya.png', 1, 1),
(3, '/categories/haldi.png', 1, 1),
(4, '/categories/garam.png', 1, 1),
(5, '/categories/kitchenking.png', 1, 1),
(6, '/categories/meat.png', 1, 1);

-- Seed Banners
INSERT INTO `banners` (`title`, `image_url`, `mobile_image_url`, `link_url`, `banner_type`, `sort_order`, `is_active`) VALUES
('Martin Masale Heritage Banner 1', '/1.png', '/mobile-1.png', '#banner-1', 'hero', 1, 1),
('Martin Masale Heritage Banner 2', '/2.png', '/mobile-2.png', '#banner-2', 'hero', 2, 1),
('Martin Masale Signature Spices', '/1.png', '/mobile-3.png', '#banner-3', 'hero', 3, 1),
('About & Recipes Special Banner', '/about-recipes-banner.jpg', NULL, '#recipes', 'promo', 4, 1);
