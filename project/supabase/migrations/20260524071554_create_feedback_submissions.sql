/*
  # Create feedback_submissions table

  1. New Tables
    - `feedback_submissions`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `email` (text, required)
      - `rating` (integer, 1-5, default 5)
      - `category` (text, optional)
      - `message` (text, required)
      - `created_at` (timestamptz, default now)

  2. Security
    - Enable RLS on `feedback_submissions`
    - Allow anyone (anon) to INSERT — public feedback submission
    - Only authenticated users can SELECT (internal review)
*/

CREATE TABLE IF NOT EXISTS feedback_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  rating integer DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  category text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE feedback_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit feedback"
  ON feedback_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view feedback"
  ON feedback_submissions
  FOR SELECT
  TO authenticated
  USING (true);
