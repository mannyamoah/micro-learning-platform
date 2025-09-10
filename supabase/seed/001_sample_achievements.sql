-- Insert sample achievements for the property investment learning platform
INSERT INTO public.achievements (name, description, icon, type, criteria, points) VALUES

-- Course completion achievements
('first-course-complete', 'Complete your first property investment course', '🏆', 'course_completion', 
 '{"courses_completed": 1}', 50),

('beginner-graduate', 'Complete all beginner-level courses', '🎓', 'course_completion', 
 '{"difficulty": "beginner", "courses_completed": 3}', 100),

('intermediate-investor', 'Complete 5 intermediate-level courses', '📈', 'course_completion', 
 '{"difficulty": "intermediate", "courses_completed": 5}', 200),

('property-expert', 'Complete 10 courses across all difficulty levels', '⭐', 'course_completion', 
 '{"total_courses_completed": 10}', 500),

-- Learning streak achievements
('consistent-learner', 'Maintain a 7-day learning streak', '🔥', 'streak', 
 '{"streak_days": 7}', 75),

('dedicated-student', 'Maintain a 30-day learning streak', '💪', 'streak', 
 '{"streak_days": 30}', 300),

('learning-machine', 'Maintain a 100-day learning streak', '⚡', 'streak', 
 '{"streak_days": 100}', 1000),

-- Quiz performance achievements  
('quiz-master', 'Score 100% on 5 different quizzes', '🧠', 'quiz_score', 
 '{"perfect_scores": 5}', 150),

('knowledge-seeker', 'Score above 90% on 10 quizzes', '📚', 'quiz_score', 
 '{"high_scores": 10, "threshold": 90}', 200),

-- Time spent achievements
('focused-learner', 'Spend 10 hours learning', '⏰', 'time_spent', 
 '{"hours": 10}', 100),

('study-champion', 'Spend 50 hours learning', '📖', 'time_spent', 
 '{"hours": 50}', 300),

('learning-legend', 'Spend 100 hours learning', '🏅', 'time_spent', 
 '{"hours": 100}', 750),

-- Milestone achievements
('early-bird', 'Complete your profile within 24 hours of signing up', '🐦', 'milestone', 
 '{"action": "profile_completed", "time_limit_hours": 24}', 25),

('deal-analyzer', 'Access DealFlow AI integration features', '🤖', 'milestone', 
 '{"action": "dealflow_accessed"}', 100),

('community-member', 'Complete 3 lessons with perfect quiz scores', '👥', 'milestone', 
 '{"perfect_lessons": 3}', 125);