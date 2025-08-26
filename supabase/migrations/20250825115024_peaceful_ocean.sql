/*
  # Fix RLS policy for leads table

  1. Security Changes
    - Drop existing restrictive policy
    - Create new policy allowing anonymous users to insert leads
    - Ensure public form submissions work correctly

  This fixes the "new row violates row-level security policy" error
  by allowing anonymous (unauthenticated) users to submit lead forms.
*/

-- Drop the existing restrictive policy if it exists
DROP POLICY IF EXISTS "Anyone can insert leads" ON leads;

-- Create a new policy that allows anonymous users to insert leads
CREATE POLICY "Allow anonymous lead submissions"
  ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Also allow authenticated users to insert leads
CREATE POLICY "Allow authenticated lead submissions"
  ON leads
  FOR INSERT
  TO authenticated
  WITH CHECK (true);