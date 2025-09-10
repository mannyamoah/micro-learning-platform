-- Add lessons table for MVP
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  duration INTEGER DEFAULT 0, -- in seconds
  video_url TEXT,
  order_number INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add lesson progress tracking
CREATE TABLE lesson_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE,
  progress_percent INTEGER DEFAULT 0, -- 0-100
  completed BOOLEAN DEFAULT false,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, lesson_id)
);

-- Insert sample lessons for Course 1: Property Investment Basics
INSERT INTO lessons (id, course_id, title, duration, video_url, order_number) VALUES
  ('lesson-1-1', '11111111-1111-1111-1111-111111111111', 'Introduction to Property Investment', 360, 'https://sample-video-url.com/lesson1', 1),
  ('lesson-1-2', '11111111-1111-1111-1111-111111111111', 'Types of Property Investment', 420, 'https://sample-video-url.com/lesson2', 2),
  ('lesson-1-3', '11111111-1111-1111-1111-111111111111', 'Financing Your First Property', 480, 'https://sample-video-url.com/lesson3', 3),
  ('lesson-1-4', '11111111-1111-1111-1111-111111111111', 'Location Analysis', 300, 'https://sample-video-url.com/lesson4', 4),
  ('lesson-1-5', '11111111-1111-1111-1111-111111111111', 'Making Your First Investment', 240, 'https://sample-video-url.com/lesson5', 5);

-- Insert sample lessons for Course 2: Buy-to-Let Essentials  
INSERT INTO lessons (id, course_id, title, duration, video_url, order_number) VALUES
  ('lesson-2-1', '22222222-2222-2222-2222-222222222222', 'Buy-to-Let Strategy Deep Dive', 300, 'https://sample-video-url.com/lesson6', 1),
  ('lesson-2-2', '22222222-2222-2222-2222-222222222222', 'Finding High-Yield Properties', 360, 'https://sample-video-url.com/lesson7', 2),
  ('lesson-2-3', '22222222-2222-2222-2222-222222222222', 'Tenant Management Mastery', 420, 'https://sample-video-url.com/lesson8', 3),
  ('lesson-2-4', '22222222-2222-2222-2222-222222222222', 'Legal Requirements & Compliance', 480, 'https://sample-video-url.com/lesson9', 4),
  ('lesson-2-5', '22222222-2222-2222-2222-222222222222', 'Tax Optimization for Landlords', 300, 'https://sample-video-url.com/lesson10', 5),
  ('lesson-2-6', '22222222-2222-2222-2222-222222222222', 'Scaling Your Portfolio', 240, 'https://sample-video-url.com/lesson11', 6);

-- Insert sample lessons for Course 3: Market Research
INSERT INTO lessons (id, course_id, title, duration, video_url, order_number) VALUES
  ('lesson-3-1', '33333333-3333-3333-3333-333333333333', 'Market Research Fundamentals', 360, 'https://sample-video-url.com/lesson12', 1),
  ('lesson-3-2', '33333333-3333-3333-3333-333333333333', 'Demographic & Economic Analysis', 420, 'https://sample-video-url.com/lesson13', 2),
  ('lesson-3-3', '33333333-3333-3333-3333-333333333333', 'Identifying Growth Areas', 360, 'https://sample-video-url.com/lesson14', 3),
  ('lesson-3-4', '33333333-3333-3333-3333-333333333333', 'Investment Decision Framework', 360, 'https://sample-video-url.com/lesson15', 4);

-- Enable RLS
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Everyone can read published lessons" ON lessons FOR SELECT USING (
  EXISTS (SELECT 1 FROM courses WHERE courses.id = lessons.course_id AND courses.is_published = true)
);

CREATE POLICY "Users can read their own lesson progress" ON lesson_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own lesson progress" ON lesson_progress FOR ALL USING (auth.uid() = user_id);