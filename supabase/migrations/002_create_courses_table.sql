-- Create courses table
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    thumbnail_url TEXT,
    difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')) DEFAULT 'beginner',
    duration INTEGER NOT NULL DEFAULT 0, -- Total course duration in seconds
    lesson_count INTEGER DEFAULT 0,
    is_published BOOLEAN DEFAULT false,
    category TEXT DEFAULT 'property-investment',
    tags TEXT[] DEFAULT '{}',
    prerequisites TEXT[] DEFAULT '{}',
    learning_objectives TEXT[] DEFAULT '{}',
    instructor_id UUID REFERENCES public.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trigger for courses table
CREATE TRIGGER handle_courses_updated_at
    BEFORE UPDATE ON public.courses
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Enable Row Level Security
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

-- Create policies for courses table
CREATE POLICY "Published courses are viewable by everyone" ON public.courses
    FOR SELECT USING (is_published = true);

CREATE POLICY "Instructors can view their own courses" ON public.courses
    FOR SELECT USING (auth.uid() = instructor_id);

CREATE POLICY "Instructors can create courses" ON public.courses
    FOR INSERT WITH CHECK (auth.uid() = instructor_id);

CREATE POLICY "Instructors can update their own courses" ON public.courses
    FOR UPDATE USING (auth.uid() = instructor_id);

-- Add indexes for performance
CREATE INDEX idx_courses_published ON public.courses(is_published);
CREATE INDEX idx_courses_difficulty ON public.courses(difficulty);
CREATE INDEX idx_courses_category ON public.courses(category);
CREATE INDEX idx_courses_instructor ON public.courses(instructor_id);
CREATE INDEX idx_courses_created_at ON public.courses(created_at DESC);