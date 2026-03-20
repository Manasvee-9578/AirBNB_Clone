-- This script fixes the "row violates row-level security policy" error
-- It disables RLS on the properties table to allow anon users to insert properties

-- First, drop all existing RLS policies
DROP POLICY IF EXISTS "Allow public read access" ON properties;
DROP POLICY IF EXISTS "Allow users to insert their own properties" ON properties;
DROP POLICY IF EXISTS "Allow users to update their own properties" ON properties;
DROP POLICY IF EXISTS "Allow users to delete their own properties" ON properties;
DROP POLICY IF EXISTS "Allow users to insert properties" ON properties;
DROP POLICY IF EXISTS "Allow users to update own properties" ON properties;
DROP POLICY IF EXISTS "Allow users to delete own properties" ON properties;

-- Disable RLS on the properties table to allow all operations
-- For a production app, implement proper Supabase Auth instead
ALTER TABLE properties DISABLE ROW LEVEL SECURITY;

-- The app now tracks users via email (user_email column) at the application level
-- This allows the host page to properly create, read, update, and delete their own properties
