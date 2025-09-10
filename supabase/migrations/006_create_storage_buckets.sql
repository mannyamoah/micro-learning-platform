-- Create storage buckets for file uploads
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types) VALUES 
    ('course-videos', 'course-videos', false, 524288000, ARRAY['video/mp4', 'video/quicktime', 'video/x-msvideo', 'video/webm']),
    ('course-thumbnails', 'course-thumbnails', true, 5242880, ARRAY['image/jpeg', 'image/png', 'image/webp']),
    ('course-resources', 'course-resources', false, 52428800, ARRAY['application/pdf', 'text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']),
    ('user-avatars', 'user-avatars', true, 2097152, ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO NOTHING;

-- Create storage policies for course videos (private, only enrolled users)
CREATE POLICY "Enrolled users can view course videos" ON storage.objects FOR SELECT
    TO authenticated
    USING (
        bucket_id = 'course-videos' AND
        (
            -- Check if user is enrolled in the course that owns this video
            EXISTS (
                SELECT 1 FROM public.lessons l
                JOIN public.user_progress up ON l.id = up.lesson_id
                WHERE l.video_url LIKE '%' || objects.name || '%'
                AND up.user_id = auth.uid()
            )
            OR
            -- Check if user is the instructor
            EXISTS (
                SELECT 1 FROM public.lessons l
                JOIN public.courses c ON l.course_id = c.id
                WHERE l.video_url LIKE '%' || objects.name || '%'
                AND c.instructor_id = auth.uid()
            )
        )
    );

-- Instructors can upload videos for their courses
CREATE POLICY "Instructors can upload course videos" ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (
        bucket_id = 'course-videos' AND
        auth.uid() IS NOT NULL
    );

CREATE POLICY "Instructors can update their course videos" ON storage.objects FOR UPDATE
    TO authenticated
    USING (
        bucket_id = 'course-videos' AND
        auth.uid() IS NOT NULL
    );

CREATE POLICY "Instructors can delete their course videos" ON storage.objects FOR DELETE
    TO authenticated
    USING (
        bucket_id = 'course-videos' AND
        auth.uid() IS NOT NULL
    );

-- Create storage policies for course thumbnails (public read)
CREATE POLICY "Course thumbnails are publicly viewable" ON storage.objects FOR SELECT
    TO public
    USING (bucket_id = 'course-thumbnails');

CREATE POLICY "Instructors can upload course thumbnails" ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (
        bucket_id = 'course-thumbnails' AND
        auth.uid() IS NOT NULL
    );

CREATE POLICY "Instructors can update course thumbnails" ON storage.objects FOR UPDATE
    TO authenticated
    USING (
        bucket_id = 'course-thumbnails' AND
        auth.uid() IS NOT NULL
    );

CREATE POLICY "Instructors can delete course thumbnails" ON storage.objects FOR DELETE
    TO authenticated
    USING (
        bucket_id = 'course-thumbnails' AND
        auth.uid() IS NOT NULL
    );

-- Create storage policies for course resources (enrolled users only)
CREATE POLICY "Enrolled users can view course resources" ON storage.objects FOR SELECT
    TO authenticated
    USING (
        bucket_id = 'course-resources' AND
        (
            -- Check if user is enrolled in a course that references this resource
            EXISTS (
                SELECT 1 FROM public.lessons l
                JOIN public.user_progress up ON l.course_id = up.course_id
                WHERE l.resources::text LIKE '%' || objects.name || '%'
                AND up.user_id = auth.uid()
            )
            OR
            -- Check if user is the instructor
            EXISTS (
                SELECT 1 FROM public.lessons l
                JOIN public.courses c ON l.course_id = c.id
                WHERE l.resources::text LIKE '%' || objects.name || '%'
                AND c.instructor_id = auth.uid()
            )
        )
    );

CREATE POLICY "Instructors can upload course resources" ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (
        bucket_id = 'course-resources' AND
        auth.uid() IS NOT NULL
    );

CREATE POLICY "Instructors can update course resources" ON storage.objects FOR UPDATE
    TO authenticated
    USING (
        bucket_id = 'course-resources' AND
        auth.uid() IS NOT NULL
    );

CREATE POLICY "Instructors can delete course resources" ON storage.objects FOR DELETE
    TO authenticated
    USING (
        bucket_id = 'course-resources' AND
        auth.uid() IS NOT NULL
    );

-- Create storage policies for user avatars
CREATE POLICY "User avatars are publicly viewable" ON storage.objects FOR SELECT
    TO public
    USING (bucket_id = 'user-avatars');

CREATE POLICY "Users can upload their own avatar" ON storage.objects FOR INSERT
    TO authenticated
    WITH CHECK (
        bucket_id = 'user-avatars' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can update their own avatar" ON storage.objects FOR UPDATE
    TO authenticated
    USING (
        bucket_id = 'user-avatars' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );

CREATE POLICY "Users can delete their own avatar" ON storage.objects FOR DELETE
    TO authenticated
    USING (
        bucket_id = 'user-avatars' AND
        auth.uid()::text = (storage.foldername(name))[1]
    );