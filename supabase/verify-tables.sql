-- Verification Query: Check if tables exist
-- Run this in SQL Editor to verify your tables were created

SELECT 
    table_name,
    table_type
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_type = 'BASE TABLE'
  AND table_name IN ('products', 'leads', 'templates')
ORDER BY table_name;

-- Expected output: Should show 3 rows (products, leads, templates)
-- If you see 0 rows, the tables weren't created - try running schema.sql again

-- Also check if RLS is enabled
SELECT 
    tablename,
    rowsecurity as rls_enabled
FROM pg_tables 
WHERE schemaname = 'public' 
  AND tablename IN ('products', 'leads', 'templates');

-- Expected output: Should show 3 rows with rls_enabled = true






