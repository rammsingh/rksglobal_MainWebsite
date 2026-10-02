-- RKS Global AI Consultancy: read-only schema verification.
-- Select the intended existing database before running this script.
-- No inquiry contents are read and no records are modified.

SELECT DATABASE() AS selected_database;

SHOW TABLES LIKE 'inquiries';

SHOW CREATE TABLE `inquiries`;

SHOW INDEX FROM `inquiries`;

SELECT
  COLUMN_NAME,
  COLUMN_TYPE,
  IS_NULLABLE,
  COLUMN_DEFAULT,
  EXTRA
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = DATABASE()
  AND TABLE_NAME = 'inquiries'
ORDER BY ORDINAL_POSITION;

SELECT COUNT(*) AS column_count_expected_13
FROM information_schema.COLUMNS
WHERE TABLE_SCHEMA = DATABASE()
  AND TABLE_NAME = 'inquiries';