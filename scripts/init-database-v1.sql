-- Create properties table
CREATE TABLE IF NOT EXISTS properties (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  state TEXT,
  price INTEGER NOT NULL,
  rating DECIMAL(3,2) DEFAULT 4.5,
  reviews INTEGER DEFAULT 0,
  type TEXT NOT NULL,
  image TEXT,
  bedrooms INTEGER DEFAULT 1,
  bathrooms INTEGER DEFAULT 1,
  guests INTEGER DEFAULT 2,
  description TEXT,
  host_name TEXT,
  host_joined_year INTEGER,
  host_response_rate INTEGER DEFAULT 95,
  is_user_property BOOLEAN DEFAULT FALSE,
  user_email TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_properties_state ON properties(state);
CREATE INDEX IF NOT EXISTS idx_properties_user_email ON properties(user_email);
CREATE INDEX IF NOT EXISTS idx_properties_is_user_property ON properties(is_user_property);

-- Enable Row Level Security
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access" ON properties
  FOR SELECT
  USING (true);

-- Create policies for user write access
CREATE POLICY "Allow users to insert their own properties" ON properties
  FOR INSERT
  WITH CHECK (
    auth.jwt() ->> 'email' = user_email
  );

CREATE POLICY "Allow users to update their own properties" ON properties
  FOR UPDATE
  USING (
    auth.jwt() ->> 'email' = user_email
  );

CREATE POLICY "Allow users to delete their own properties" ON properties
  FOR DELETE
  USING (
    auth.jwt() ->> 'email' = user_email
  );
