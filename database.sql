-- GITA — schema for Next.js + Express + MySQL
-- Run: mysql -u root -p < database.sql
-- Config that lived in config.php → rows in `app_config` (non-secret settings).

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS `gita_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `gita_db`;

-- Key-value settings migrated from PHP config (public / app-level only).
CREATE TABLE IF NOT EXISTS `app_config` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `config_key` VARCHAR(191) NOT NULL,
  `config_value` TEXT NULL,
  `value_type` ENUM('string','number','boolean','json') NOT NULL DEFAULT 'string',
  `description` VARCHAR(512) NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_app_config_key` (`config_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contact form submissions (Express API will insert here — STEP 6).
CREATE TABLE IF NOT EXISTS `contact_submissions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(64) NULL,
  `organization` VARCHAR(255) NULL,
  `message` TEXT NOT NULL,
  `source` VARCHAR(64) NULL DEFAULT 'website',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_contact_created` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
