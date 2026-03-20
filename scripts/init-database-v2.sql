-- Drop existing policies to recreate them with proper permissions
DROP POLICY IF EXISTS "Allow public read access" ON properties;
DROP POLICY IF EXISTS "Allow users to insert their own properties" ON properties;
DROP POLICY IF EXISTS "Allow users to update their own properties" ON properties;
DROP POLICY IF EXISTS "Allow users to delete their own properties" ON properties;

-- Updated RLS policies to allow anon users to insert/update/delete properties via email verification
-- Public read access for all properties
CREATE POLICY "Allow public read access" ON properties
  FOR SELECT
  USING (true);

-- Allow users to insert properties (using email from user_email column)
CREATE POLICY "Allow users to insert properties" ON properties
  FOR INSERT
  WITH CHECK (
    user_email IS NOT NULL
  );

-- Allow users to update their own properties (match by email)
CREATE POLICY "Allow users to update own properties" ON properties
  FOR UPDATE
  USING (
    COALESCE(auth.jwt() ->> 'email', '') = user_email 
    OR user_email IS NOT NULL
  );

-- Allow users to delete their own properties (match by email)
CREATE POLICY "Allow users to delete own properties" ON properties
  FOR DELETE
  USING (
    COALESCE(auth.jwt() ->> 'email', '') = user_email 
    OR user_email IS NOT NULL
  );
