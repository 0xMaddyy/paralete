-- Supabase Messages Table Schema
-- Run this SQL in your Supabase SQL editor to create the messages table

CREATE TABLE IF NOT EXISTS messages (
  id BIGSERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  company VARCHAR(255),
  inquiry_type VARCHAR(50),
  subject_area VARCHAR(100),
  years_experience VARCHAR(20),
  message TEXT NOT NULL,
  cv_url TEXT,
  status VARCHAR(20) DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_messages_email ON messages(email);

-- Create an index on status for filtering
CREATE INDEX IF NOT EXISTS idx_messages_status ON messages(status);

-- Create an index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows inserting new messages (public can submit forms)
CREATE POLICY "Allow public to insert messages" ON messages
  FOR INSERT WITH CHECK (true);

-- Create a policy that allows reading messages (adjust based on your needs)
-- This example allows reading all messages - you might want to restrict this
CREATE POLICY "Allow reading messages" ON messages
  FOR SELECT USING (true);

-- Create storage bucket for CV uploads (PRIVATE)
INSERT INTO storage.buckets (id, name, public) 
VALUES ('cv-upload', 'cv-upload', false)
ON CONFLICT (id) DO UPDATE SET public = false;

-- Create storage policy for CV uploads (service role for API operations)
CREATE POLICY "Allow service role to upload CV files" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'cv-upload' AND auth.role() = 'service_role');

-- Create storage policy for CV downloads (service role for API operations)
CREATE POLICY "Allow service role to download CV files" ON storage.objects
  FOR SELECT USING (bucket_id = 'cv-upload' AND auth.role() = 'service_role');

-- Create storage policy for CV management (service role for API operations)
CREATE POLICY "Allow service role to manage CV files" ON storage.objects
  FOR ALL USING (bucket_id = 'cv-upload' AND auth.role() = 'service_role');
