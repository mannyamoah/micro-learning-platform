-- Create achievements table for gamification
CREATE TABLE IF NOT EXISTS public.achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    icon TEXT, -- Icon name or URL
    type TEXT CHECK (type IN ('course_completion', 'streak', 'quiz_score', 'time_spent', 'milestone')) NOT NULL,
    criteria JSONB NOT NULL, -- JSON object defining achievement criteria
    points INTEGER DEFAULT 0, -- Points awarded for this achievement
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trigger for achievements table
CREATE TRIGGER handle_achievements_updated_at
    BEFORE UPDATE ON public.achievements
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Create user_achievements table for tracking earned achievements
CREATE TABLE IF NOT EXISTS public.user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    achievement_id UUID REFERENCES public.achievements(id) ON DELETE CASCADE NOT NULL,
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    progress JSONB DEFAULT '{}', -- Track progress towards achievement
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(user_id, achievement_id)
);

-- Create learning_streaks table for tracking consecutive learning days
CREATE TABLE IF NOT EXISTS public.learning_streaks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    current_streak INTEGER DEFAULT 0,
    longest_streak INTEGER DEFAULT 0,
    last_learning_date DATE,
    streak_start_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trigger for learning_streaks table
CREATE TRIGGER handle_learning_streaks_updated_at
    BEFORE UPDATE ON public.learning_streaks
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Function to update learning streak when user completes a lesson
CREATE OR REPLACE FUNCTION public.update_learning_streak()
RETURNS TRIGGER AS $$
DECLARE
    today_date DATE := CURRENT_DATE;
    user_streak RECORD;
BEGIN
    -- Only update streak when a lesson is completed
    IF NEW.completed = true AND (OLD.completed = false OR OLD.completed IS NULL) THEN
        -- Get or create user's streak record
        SELECT * INTO user_streak 
        FROM public.learning_streaks 
        WHERE user_id = NEW.user_id;
        
        IF user_streak IS NULL THEN
            -- Create new streak record
            INSERT INTO public.learning_streaks (
                user_id, 
                current_streak, 
                longest_streak, 
                last_learning_date, 
                streak_start_date
            ) VALUES (
                NEW.user_id, 
                1, 
                1, 
                today_date, 
                today_date
            );
        ELSE
            -- Update existing streak
            IF user_streak.last_learning_date IS NULL OR user_streak.last_learning_date < today_date THEN
                -- Check if streak continues (previous day) or breaks
                IF user_streak.last_learning_date = today_date - INTERVAL '1 day' THEN
                    -- Continue streak
                    UPDATE public.learning_streaks 
                    SET 
                        current_streak = current_streak + 1,
                        longest_streak = GREATEST(longest_streak, current_streak + 1),
                        last_learning_date = today_date,
                        updated_at = NOW()
                    WHERE user_id = NEW.user_id;
                ELSIF user_streak.last_learning_date < today_date - INTERVAL '1 day' THEN
                    -- Reset streak
                    UPDATE public.learning_streaks 
                    SET 
                        current_streak = 1,
                        last_learning_date = today_date,
                        streak_start_date = today_date,
                        updated_at = NOW()
                    WHERE user_id = NEW.user_id;
                END IF;
                -- If last_learning_date = today_date, no update needed (already learned today)
            END IF;
        END IF;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to update learning streak
CREATE TRIGGER update_learning_streak_on_completion
    AFTER INSERT OR UPDATE ON public.user_progress
    FOR EACH ROW
    EXECUTE FUNCTION public.update_learning_streak();

-- Enable Row Level Security
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_streaks ENABLE ROW LEVEL SECURITY;

-- Create policies for achievements (public read)
CREATE POLICY "Achievements are viewable by everyone" ON public.achievements
    FOR SELECT USING (is_active = true);

-- Create policies for user_achievements
CREATE POLICY "Users can view their own achievements" ON public.user_achievements
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can create user achievements" ON public.user_achievements
    FOR INSERT WITH CHECK (true); -- This will be controlled by functions

-- Create policies for learning_streaks
CREATE POLICY "Users can view their own learning streaks" ON public.learning_streaks
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can manage learning streaks" ON public.learning_streaks
    FOR ALL USING (auth.uid() = user_id);

-- Add indexes for performance
CREATE INDEX idx_achievements_type ON public.achievements(type);
CREATE INDEX idx_achievements_active ON public.achievements(is_active) WHERE is_active = true;

CREATE INDEX idx_user_achievements_user_id ON public.user_achievements(user_id);
CREATE INDEX idx_user_achievements_earned_at ON public.user_achievements(earned_at DESC);

CREATE INDEX idx_learning_streaks_user_id ON public.learning_streaks(user_id);
CREATE INDEX idx_learning_streaks_current_streak ON public.learning_streaks(current_streak DESC);