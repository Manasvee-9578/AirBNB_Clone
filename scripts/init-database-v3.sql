-- Disable RLS temporarily to allow anon users to insert data
-- This script fixes the "row-level security policy" error

-- Drop all existing policies
DROP POLICY IF EXISTS "Allow public read access" ON properties;
DROP POLICY IF EXISTS "Allow users to insert their own properties" ON properties;
DROP POLICY IF EXISTS "Allow users to update their own properties" ON properties;
DROP POLICY IF EXISTS "Allow users to delete their own properties" ON properties;
DROP POLICY IF EXISTS "Allow users to insert properties" ON properties;
DROP POLICY IF EXISTS "Allow users to update own properties" ON properties;
DROP POLICY IF EXISTS "Allow users to delete own properties" ON properties;

-- Disable RLS to allow anon access for demo purposes
ALTER TABLE properties DISABLE ROW LEVEL SECURITY;

-- Alternative: If you want to keep RLS enabled, create permissive policies:
-- ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
-- 
-- CREATE POLICY "Enable read access for all" ON properties
--   FOR SELECT USING (true);
--
-- CREATE POLICY "Enable insert for all" ON properties
--   FOR INSERT WITH CHECK (true);
--
-- CREATE POLICY "Enable update for all" ON properties
--   FOR UPDATE USING (true) WITH CHECK (true);
--
-- CREATE POLICY "Enable delete for all" ON properties
--   FOR DELETE USING (true);
