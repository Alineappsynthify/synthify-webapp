/*
  # Create prompts table

  1. New Tables
    - `prompts`
      - `id` (uuid, primary key) - Unique identifier for each prompt
      - `title` (text) - Title of the prompt
      - `content` (text) - The prompt content
      - `user_id` (uuid) - Reference to the user who created the prompt
      - `created_at` (timestamptz) - Timestamp when prompt was created
      - `updated_at` (timestamptz) - Timestamp when prompt was last updated

  2. Security
    - Enable RLS on `prompts` table
    - Add policy for authenticated users to read their own prompts
    - Add policy for authenticated users to create prompts
    - Add policy for authenticated users to update their own prompts
    - Add policy for authenticated users to delete their own prompts
*/

CREATE TABLE IF NOT EXISTS prompts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  user_id uuid NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE prompts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own prompts"
  ON prompts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create prompts"
  ON prompts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own prompts"
  ON prompts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own prompts"
  ON prompts FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS prompts_user_id_idx ON prompts(user_id);
CREATE INDEX IF NOT EXISTS prompts_created_at_idx ON prompts(created_at DESC);