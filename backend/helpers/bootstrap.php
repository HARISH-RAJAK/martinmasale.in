<?php
// backend/helpers/bootstrap.php
// Ensures required tables exist on fresh MySQL databases before auth or CRUD runs.

function ensureDatabaseSchema(PDO $db): void {
    $statements = [
        "CREATE TABLE IF NOT EXISTS `admins` (
          `id` INT AUTO_INCREMENT PRIMARY KEY,
          `username` VARCHAR(50) NOT NULL UNIQUE,
          `password_hash` VARCHAR(255) NOT NULL,
          `email` VARCHAR(100) NOT NULL UNIQUE,
          `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `categories` (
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
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `subcategories` (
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
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `products` (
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
          `shelf_life` VARCHAR(60) DEFAULT '12 Months',
          `is_featured` TINYINT(1) DEFAULT 1,
          `is_active` TINYINT(1) DEFAULT 1,
          `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE SET NULL,
          FOREIGN KEY (`subcategory_id`) REFERENCES `subcategories` (`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `product_variants` (
          `id` INT AUTO_INCREMENT PRIMARY KEY,
          `product_id` INT NOT NULL,
          `weight` VARCHAR(40) NOT NULL,
          `price` DECIMAL(10,2) NOT NULL,
          `mrp` DECIMAL(10,2) NOT NULL,
          `in_stock` TINYINT(1) DEFAULT 1,
          `sort_order` INT DEFAULT 0,
          `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `product_images` (
          `id` INT AUTO_INCREMENT PRIMARY KEY,
          `product_id` INT NOT NULL,
          `image_url` VARCHAR(255) NOT NULL,
          `is_primary` TINYINT(1) DEFAULT 0,
          `sort_order` INT DEFAULT 0,
          `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `banners` (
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
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    ];

    foreach ($statements as $sql) {
        $db->exec($sql);
    }
}
