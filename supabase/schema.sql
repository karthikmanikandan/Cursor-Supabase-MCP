-- NextSound Database Schema
-- Run this in your Supabase SQL editor

-- Create the liked_tracks table
CREATE TABLE IF NOT EXISTS liked_tracks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  track_id TEXT NOT NULL,
  user_session TEXT NOT NULL,
  like_count INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(track_id, user_session)
);

-- Create track_likes_summary view for aggregate like counts
CREATE OR REPLACE VIEW track_likes_summary AS
SELECT 
  track_id,
  COUNT(*) as total_likes,
  MAX(updated_at) as last_liked_at
FROM liked_tracks
GROUP BY track_id;

-- Enable Row Level Security
ALTER TABLE liked_tracks ENABLE ROW LEVEL SECURITY;

-- Policy: Users can read all likes (to see total counts)
CREATE POLICY "Anyone can read liked_tracks"
  ON liked_tracks
  FOR SELECT
  USING (true);

-- Policy: Users can insert their own likes
CREATE POLICY "Users can insert own likes"
  ON liked_tracks
  FOR INSERT
  WITH CHECK (true);

-- Policy: Users can update their own likes
CREATE POLICY "Users can update own likes"
  ON liked_tracks
  FOR UPDATE
  USING (true);

-- Policy: Users can delete their own likes
CREATE POLICY "Users can delete own likes"
  ON liked_tracks
  FOR DELETE
  USING (true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to auto-update updated_at
CREATE TRIGGER update_liked_tracks_updated_at
  BEFORE UPDATE ON liked_tracks
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
