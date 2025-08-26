/*
  # Comprehensive RLS Fix for Leads Table

  1. Security Changes
    - Drop all existing policies on leads table
    - Disable and re-enable RLS to ensure clean state
    - Create new policies specifically for anonymous lead submissions
    - Add policy for service role to read all leads

  2. Policies Created
    - Allow anonymous users to insert leads
    - Allow authenticated users to insert leads  
    - Allow service role to read all leads for admin purposes
*/

-- Drop all existing policies on the leads table
DROP POLICY IF EXISTS "Allow anonymous lead submissions" ON leads;
DROP POLICY IF EXISTS "Allow authenticated lead submissions" ON leads;
DROP POLICY IF EXISTS "Service role can read all leads" ON leads;

-- Disable RLS temporarily to clean up
ALTER TABLE leads DISABLE ROW LEVEL SECURITY;

-- Re-enable RLS
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Create policy for anonymous users to insert leads
CREATE POLICY "Enable insert for anonymous users" ON leads
  FOR INSERT TO anon
  WITH CHECK (true);

-- Create policy for authenticated users to insert leads
CREATE POLICY "Enable insert for authenticated users" ON leads
  FOR INSERT TO authenticated
  WITH CHECK (true);

-- Create policy for service role to read all leads (for admin purposes)
CREATE POLICY "Enable read for service role" ON leads
  FOR SELECT TO service_role
  USING (true);