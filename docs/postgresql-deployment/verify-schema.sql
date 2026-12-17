-- RKS Global AI Consultancy: read-only PostgreSQL schema verification.
-- Run against the target PostgreSQL database before/after deploying.
-- No inquiry contents are read and no records are modified.

SELECT current_database() AS selected_database, version() AS postgres_version;

SELECT to_regclass('public.inquiries') AS inquiries_table;

SELECT
  column_name,
  data_type,
  character_maximum_length,
  is_nullable,
  column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'inquiries'
ORDER BY ordinal_position;

SELECT COUNT(*) AS column_count_expected_13
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name = 'inquiries';

SELECT indexname, indexdef
FROM pg_indexes
WHERE schemaname = 'public'
  AND tablename = 'inquiries'
ORDER BY indexname;
