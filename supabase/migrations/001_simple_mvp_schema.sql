-- Simple MVP Database Schema for 24-hour deployment

-- Users table (simplified)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Courses table (simplified)
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  duration INTEGER DEFAULT 0, -- in seconds
  lesson_count INTEGER DEFAULT 0,
  thumbnail TEXT,
  difficulty TEXT DEFAULT 'beginner',
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User progress table (just completion %)
CREATE TABLE user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  progress_percent INTEGER DEFAULT 0, -- 0-100
  completed_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, course_id)
);

-- Insert sample courses for demo
INSERT INTO courses (id, title, description, duration, lesson_count, thumbnail, difficulty) VALUES
  ('11111111-1111-1111-1111-111111111111', 'Property Investment Basics', 'Learn the fundamentals of property investment in 30 minutes.', 1800, 5, 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=225&fit=crop', 'beginner'),
  ('22222222-2222-2222-2222-222222222222', 'Buy-to-Let Essentials', 'Everything you need to know about buy-to-let property.', 2100, 6, 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&h=225&fit=crop', 'beginner'),
  ('33333333-3333-3333-3333-333333333333', 'Market Research', 'How to research property markets effectively.', 1500, 4, 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=225&fit=crop', 'intermediate');

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- Simple RLS policies
CREATE POLICY "Users can read their own data" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Everyone can read published courses" ON courses FOR SELECT USING (is_published = true);
CREATE POLICY "Users can read their own progress" ON user_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own progress" ON user_progress FOR ALL USING (auth.uid() = user_id);