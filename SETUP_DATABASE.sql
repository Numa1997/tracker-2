-- Run this in Supabase SQL Editor:
-- https://supabase.com/dashboard/project/nabaqkcrvbhjsvefrbai/sql/new

CREATE TABLE IF NOT EXISTS student_reports (
  id            uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  student_name  text NOT NULL,
  hour          integer NOT NULL CHECK (hour >= 1 AND hour <= 8),
  good          integer NOT NULL DEFAULT 0,
  bad           integer NOT NULL DEFAULT 0,
  explanation   text NOT NULL DEFAULT '',
  created_at    timestamptz DEFAULT now(),
  UNIQUE(student_name, hour)
);

ALTER TABLE student_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all access"
  ON student_reports
  FOR ALL
  USING (true)
  WITH CHECK (true);
