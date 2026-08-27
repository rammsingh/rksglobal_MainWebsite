CREATE TABLE IF NOT EXISTS `inquiries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `company` VARCHAR(160) NULL,
  `email` VARCHAR(254) NOT NULL,
  `mobile` VARCHAR(40) NULL,
  `country` VARCHAR(100) NULL,
  `service` VARCHAR(120) NULL,
  `budget` VARCHAR(120) NULL,
  `message` TEXT NOT NULL,
  `source` VARCHAR(32) NOT NULL DEFAULT 'website',
  `status` VARCHAR(32) NOT NULL DEFAULT 'new',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `inquiries_email_idx` (`email`),
  INDEX `inquiries_created_at_idx` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;