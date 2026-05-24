/*
  # Create career_applications table

  1. New Tables
    - `career_applications`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `email` (text, required)
      - `phone` (text, required)
      - `position` (text, required)
      - `experience` (text, optional)
      - `education` (text, optional)
      - `cover_letter` (text, optional)
      - `resume_link` (text, optional)
      - `created_at` (timestamptz, default now)

  2. Security
    - Enable RLS on `career_applications`
    - Allow anyone (anon) to INSERT — public career applications
    - Only authenticated users can SELECT (internal HR use)
*/

CREATE TABLE IF NOT EXISTS career_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  position text NOT NULL,
  experience text,
  education text,
  cover_letter text,
  resume_link text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE career_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can apply for careers"
  ON career_applications
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view applications"
  ON career_applications
  FOR SELECT
  TO authenticated
  USING (true);
