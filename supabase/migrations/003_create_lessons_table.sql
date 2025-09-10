-- Create lessons table
CREATE TABLE IF NOT EXISTS public.lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    video_url TEXT NOT NULL,
    duration INTEGER NOT NULL DEFAULT 0, -- Lesson duration in seconds
    order_index INTEGER NOT NULL DEFAULT 0,
    resources JSONB DEFAULT '[]', -- Array of resources (PDFs, links, etc.)
    quiz_questions JSONB DEFAULT '[]', -- Array of quiz questions
    is_preview BOOLEAN DEFAULT false, -- Can be viewed without enrollment
    transcript TEXT, -- Video transcript for search/accessibility
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Ensure order_index is unique per course
    UNIQUE(course_id, order_index)
);

-- Create trigger for lessons table
CREATE TRIGGER handle_lessons_updated_at
    BEFORE UPDATE ON public.lessons
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Function to update course lesson count and duration
CREATE OR REPLACE FUNCTION public.update_course_stats()
RETURNS TRIGGER AS $$
BEGIN
    -- Update lesson count and total duration for the course
    UPDATE public.courses 
    SET 
        lesson_count = (
            SELECT COUNT(*) 
            FROM public.lessons 
            WHERE course_id = COALESCE(NEW.course_id, OLD.course_id)
        ),
        duration = (
            SELECT COALESCE(SUM(duration), 0) 
            FROM public.lessons 
            WHERE course_id = COALESCE(NEW.course_id, OLD.course_id)
        ),
        updated_at = NOW()
    WHERE id = COALESCE(NEW.course_id, OLD.course_id);
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Create triggers to automatically update course stats
CREATE TRIGGER update_course_stats_on_lesson_change
    AFTER INSERT OR UPDATE OR DELETE ON public.lessons
    FOR EACH ROW
    EXECUTE FUNCTION public.update_course_stats();

-- Enable Row Level Security
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;

-- Create policies for lessons table
CREATE POLICY "Preview lessons are viewable by everyone" ON public.lessons
    FOR SELECT USING (
        is_preview = true AND 
        EXISTS (
            SELECT 1 FROM public.courses 
            WHERE courses.id = lessons.course_id 
            AND courses.is_published = true
        )
    );

CREATE POLICY "Enrolled users can view lessons" ON public.lessons
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.user_progress 
            WHERE user_progress.user_id = auth.uid() 
            AND user_progress.course_id = lessons.course_id
        ) OR 
        EXISTS (
            SELECT 1 FROM public.courses 
            WHERE courses.id = lessons.course_id 
            AND courses.instructor_id = auth.uid()
        )
    );

CREATE POLICY "Instructors can manage their course lessons" ON public.lessons
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.courses 
            WHERE courses.id = lessons.course_id 
            AND courses.instructor_id = auth.uid()
        )
    );

-- Add indexes for performance
CREATE INDEX idx_lessons_course_id ON public.lessons(course_id);
CREATE INDEX idx_lessons_order ON public.lessons(course_id, order_index);
CREATE INDEX idx_lessons_preview ON public.lessons(is_preview) WHERE is_preview = true;