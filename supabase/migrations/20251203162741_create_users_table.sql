/*
  # Create Users Table

  ## Description
  Creates a users table for the User Management Dashboard application with complete user information including contact details, company, and geographic location.

  ## Tables Created
  
  ### `users`
  Stores all user information with the following fields:
  - `id` (uuid, primary key) - Unique identifier for each user
  - `name` (text, required) - User's full name
  - `email` (text, required, unique) - User's email address
  - `phone` (text, required) - User's phone number
  - `company` (text, required) - User's company name
  - `street` (text, required) - Street address
  - `city` (text, required) - City name
  - `zipcode` (text, required) - ZIP/postal code
  - `lat` (numeric) - Latitude coordinate for user location
  - `lng` (numeric) - Longitude coordinate for user location
  - `created_at` (timestamptz) - Timestamp when user was created
  - `updated_at` (timestamptz) - Timestamp when user was last updated

  ## Security
  - Row Level Security (RLS) is enabled on the users table
  - Public read access is allowed for all users (anyone can view)
  - Public insert, update, and delete access is allowed (for demo purposes)
  
  ## Notes
  - Email addresses must be unique across all users
  - All fields except geographic coordinates are required
  - Timestamps are automatically managed with defaults and triggers
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  phone text NOT NULL,
  company text NOT NULL,
  street text NOT NULL,
  city text NOT NULL,
  zipcode text NOT NULL,
  lat numeric,
  lng numeric,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (for demo purposes)
CREATE POLICY "Allow public read access"
  ON users
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert access"
  ON users
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update access"
  ON users
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access"
  ON users
  FOR DELETE
  TO public
  USING (true);

-- Create trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data for testing
INSERT INTO users (name, email, phone, company, street, city, zipcode, lat, lng)
VALUES 
  ('John Doe', 'john.doe@example.com', '+1-555-0101', 'Tech Corp', '123 Main St', 'New York', '10001', 40.7128, -74.0060),
  ('Jane Smith', 'jane.smith@example.com', '+1-555-0102', 'Design Studios', '456 Oak Ave', 'Los Angeles', '90001', 34.0522, -118.2437),
  ('Bob Johnson', 'bob.johnson@example.com', '+1-555-0103', 'Marketing Inc', '789 Pine Rd', 'Chicago', '60601', 41.8781, -87.6298)
ON CONFLICT (email) DO NOTHING;