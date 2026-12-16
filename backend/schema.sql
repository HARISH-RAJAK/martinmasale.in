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
(1, 'ऑर्गेनिक मसाले', 'Organic Spices', 'organic-spices', '/packets/red-chilli-powder.png', 1, 1),
(2, 'स्पेशल पाउडर', 'Specialty Powders', 'specialty-powders', '/packets/ginger-powder.png', 2, 1)
ON DUPLICATE KEY UPDATE `name_hindi`=VALUES(`name_hindi`), `name_english`=VALUES(`name_english`);

-- Seed Subcategories
INSERT INTO `subcategories` (`id`, `category_id`, `name_hindi`, `name_english`, `slug`, `sort_order`, `is_active`) VALUES
(1, 1, 'दैनिक पिसे मसाले', 'Everyday Ground Spices', 'everyday-ground-spices', 1, 1),
(2, 2, 'इम्युनिटी व चटपटे पाउडर', 'Immunity & Tangy Powders', 'immunity-tangy-powders', 2, 1)
ON DUPLICATE KEY UPDATE `name_hindi`=VALUES(`name_hindi`), `name_english`=VALUES(`name_english`);

-- Seed Products
INSERT INTO `products` (`id`, `slug`, `name_hindi`, `name_english`, `category_id`, `subcategory_id`, `tag`, `rating`, `review_count`, `short_desc`, `full_desc`, `features`, `ingredients`, `how_to_use`, `fssai_number`, `shelf_life`, `is_featured`, `is_active`) VALUES
(1, 'red-chilli-powder', 'मार्टिन ऑर्गेनिक लाल मिर्च पाउडर', 'Martin Organic Red Chilli Powder', 1, 1, 'बेस्टसेलर', 4.9, 214,
 'सर्वश्रेष्ठ लाल मिर्चों से तैयार, गहरा प्राकृतिक रंग, तीखापन और हर व्यंजन में असली खुशबू।',
 'मार्टिन ऑर्गेनिक लाल मिर्च पाउडर बेहतरीन गुणवत्ता वाली लाल मिर्चों को सावधानीपूर्वक चुनकर और बारीक पीसकर तैयार किया गया है। कोई कृत्रिम रंग या प्रिजर्वेटिव नहीं।',
 '[\"100% शुद्ध और शाकाहारी (100% VEG)\", \"रोग प्रतिरोधक क्षमता बढ़ाता है व पाचन में सहायक\", \"कोई कृत्रिम रंग या प्रिजर्वेटिव नहीं\", \"एयरटाइट ज़िप-पैक ताजगी बरकरार रखे\"]',
 '100% शुद्ध ऑर्गेनिक लाल मिर्च (Pure Organic Red Chillies)',
 'सब्ज़ी, दाल, स्नैक्स, सूप, करी और BBQ व ग्रिल्स में स्वादानुसार डालें।',
 '10020051003421', '12 Months from MFG', 1, 1),

(2, 'turmeric-powder', 'मार्टिन ऑर्गेनिक हल्दी पाउडर', 'Martin Organic Turmeric Powder', 1, 1, 'इम्युनिटी बूस्टर', 4.9, 248,
 'प्राकृतिक करक्यूमिन से भरपूर शुद्ध हल्दी — रोग प्रतिरोधक क्षमता बढ़ाए और पाचन को बेहतर बनाए।',
 'मार्टिन ऑर्गेनिक हल्दी पाउडर चुनिंदा उच्च-करक्यूमिन हल्दी की गांठों से तैयार किया गया है। बिना किसी पॉलिश या मिलावट के 100% शुद्ध।',
 '[\"प्राकृतिक करक्यूमिन से भरपूर (Boosts Immunity)\", \"पाचन तंत्र को मजबूत बनाता है (Supports Digestion)\", \"100% शुद्ध, बिना मिलावट व पॉलिश-मुक्त\", \"हल्दी दूध और दैनिक रसोई के लिए सर्वोत्तम\"]',
 '100% शुद्ध ऑर्गेनिक हल्दी की गांठें (Pure Organic Turmeric Rhizomes)',
 'दैनिक करी, दाल, सब्ज़ी, सूप और गर्म दूध में आधा चम्मच डालें।',
 '10020051003421', '12 Months from MFG', 1, 1),

(3, 'coriander-powder', 'मार्टिन ऑर्गेनिक धनिया पाउडर', 'Martin Organic Coriander (Dhania) Powder', 1, 1, 'ताज़ा सुगंध', 4.8, 165,
 'ताज़े साबुत धनिए के बीजों से पिसा हुआ सुगंधित पाउडर — ग्रेवी को दे लाजवाब स्वाद और महक।',
 'मार्टिन ऑर्गेनिक धनिया पाउडर सुनहरे-हरे साबुत धनिए के बीजों से धीमी पिसाई द्वारा तैयार किया जाता है ताकि इसके प्राकृतिक तेल सुरक्षित रहें।',
 '[\"ताज़ा और सौंधी प्राकृतिक खुशबू\", \"पाचन में सहायक व रोग प्रतिरोधक गुणों से युक्त\", \"कोई कृत्रिम रंग या फिलर नहीं\", \"सब्ज़ी और ग्रेवी को प्राकृतिक गाढ़ापन दे\"]',
 '100% शुद्ध ऑर्गेनिक साबुत धनिया बीज (Whole Organic Coriander Seeds)',
 'सब्ज़ी, दाल, चटनी, करी और ग्रिल मैरिनेशन में 1 से 2 छोटे चम्मच डालें।',
 '10020051003421', '12 Months from MFG', 1, 1),

(4, 'ginger-powder', 'मार्टिन ऑर्गेनिक अदरक (सोंठ) पाउडर', 'Martin Organic Ginger (Sonth) Powder', 2, 2, 'आयुर्वेदिक गुण', 4.9, 152,
 'धूप में सुखाई गई शुद्ध अदरक से निर्मित सोंठ पाउडर — चाय, काढ़ा, पाचन और मसालेदार व्यंजनों के लिए श्रेष्ठ।',
 'मार्टिन ऑर्गेनिक अदरक (सोंठ) पाउडर चुनिंदा ताज़ा अदरक की जड़ों को स्वच्छता से सुखाकर और पीसकर तैयार किया गया है।',
 '[\"इम्युनिटी और गले की राहत के लिए उत्तम\", \"पाचन क्रिया को तेज व तंदुरुस्त बनाए\", \"100% शुद्ध अदरक — बिना किसी स्टार्च या मिलावट के\", \"चाय, सूप, करी और बेकिंग के लिए उपयोगी\"]',
 '100% शुद्ध ऑर्गेनिक सूखा अदरक / सोंठ (Pure Sun-Dried Organic Ginger)',
 'मसाला चाय, काढ़ा, सूप, करी या बेकरी में ¼ से ½ छोटा चम्मच उपयोग करें।',
 '10020051003421', '12 Months from MFG', 1, 1),

(5, 'amchur-powder', 'मार्टिन ऑर्गेनिक आमचूर (मैंगो) पाउडर', 'Martin Organic Mango (Amchur) Powder', 2, 2, 'चटपटा स्वाद', 4.8, 138,
 'कच्चे हरे आम की खटास से भरपूर 100% प्राकृतिक आमचूर पाउडर — चाट, समोसा, छोले और सब्ज़ियों की जान।',
 'मार्टिन ऑर्गेनिक आमचूर (मैंगो) पाउडर धूप में सुखाए गए कच्चे हरे आम के स्लाइस से तैयार किया गया है। कोई साइट्रिक एसिड नहीं।',
 '[\"100% असली कच्चे आम से निर्मित — कोई साइट्रिक एसिड नहीं\", \"इम्युनिटी और पाचन में प्राकृतिक रूप से सहायक\", \"चाट, पकोड़े, छोले और सब्ज़ियों को दे चटपटा ज़ायका\", \"एयरटाइट ज़िप पैक नमी से सुरक्षा के लिए\"]',
 '100% शुद्ध ऑर्गेनिक सूखा कच्चा आम (Sun-Dried Organic Raw Green Mango)',
 'छोले, चाट, भिंडी, आलू की सब्ज़ी, सूप या BBQ में ½ से 1 छोटा चम्मच छिड़कें।',
 '10020051003421', '12 Months from MFG', 1, 1)
ON DUPLICATE KEY UPDATE `slug`=VALUES(`slug`);

-- Seed Product Variants
INSERT INTO `product_variants` (`product_id`, `weight`, `price`, `mrp`, `in_stock`, `sort_order`) VALUES
(1, '100g', 55.00, 70.00, 1, 1),
(1, '200g', 105.00, 135.00, 1, 2),
(1, '500g', 245.00, 310.00, 1, 3),
(1, '1kg', 470.00, 590.00, 1, 4),
(2, '100g', 48.00, 60.00, 1, 1),
(2, '200g', 92.00, 115.00, 1, 2),
(2, '500g', 215.00, 270.00, 1, 3),
(2, '1kg', 410.00, 510.00, 1, 4),
(3, '100g', 45.00, 58.00, 1, 1),
(3, '200g', 86.00, 110.00, 1, 2),
(3, '500g', 205.00, 255.00, 1, 3),
(3, '1kg', 390.00, 485.00, 1, 4),
(4, '100g', 65.00, 85.00, 1, 1),
(4, '200g', 125.00, 160.00, 1, 2),
(4, '500g', 295.00, 375.00, 1, 3),
(5, '100g', 62.00, 80.00, 1, 1),
(5, '200g', 118.00, 150.00, 1, 2),
(5, '500g', 280.00, 350.00, 1, 3);

-- Seed Product Primary Images
INSERT INTO `product_images` (`product_id`, `image_url`, `is_primary`, `sort_order`) VALUES
(1, '/packets/red-chilli-powder.png', 1, 1),
(2, '/packets/turmeric-powder.png', 1, 1),
(3, '/packets/coriander-powder.png', 1, 1),
(4, '/packets/ginger-powder.png', 1, 1),
(5, '/packets/amchur-powder.png', 1, 1);

-- Seed Banners
INSERT INTO `banners` (`title`, `image_url`, `mobile_image_url`, `link_url`, `banner_type`, `sort_order`, `is_active`) VALUES
('Martin Masale Heritage Banner 1', '/1.png', '/mobile-1.png', '#banner-1', 'hero', 1, 1),
('Martin Masale Heritage Banner 2', '/2.png', '/mobile-2.png', '#banner-2', 'hero', 2, 1),
('Martin Masale Signature Spices', '/1.png', '/mobile-3.png', '#banner-3', 'hero', 3, 1),
('About & Recipes Special Banner', '/about-recipes-banner.jpg', NULL, '#recipes', 'promo', 4, 1);
