import { NextRequest } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { errorResponse, successResponse, withAuth, handleCors } from '@/lib/api-utils'

export async function OPTIONS(request: NextRequest) {
  return handleCors(request) || new Response(null, { status: 200 })
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const corsResponse = handleCors(request)
  if (corsResponse) return corsResponse

  return withAuth(request, async (request, user) => {
    try {
      const { id: courseId } = params
      const supabase = createServerSupabaseClient()

      // Check if course exists and is published
      const { data: course, error: courseError } = await supabase
        .from('courses')
        .select('id, title')
        .eq('id', courseId)
        .eq('is_published', true)
        .single()

      if (courseError || !course) {
        return errorResponse('Course not found', 404)
      }

      // Check if user is already enrolled
      const { data: existingEnrollment } = await supabase
        .from('user_progress')
        .select('id')
        .eq('user_id', user.id)
        .eq('course_id', courseId)
        .limit(1)
        .single()

      if (existingEnrollment) {
        return successResponse(
          { enrolled: true, courseId, courseTitle: course.title },
          'Already enrolled in course'
        )
      }

      // Get first lesson to create initial progress entry
      const { data: firstLesson, error: lessonError } = await supabase
        .from('lessons')
        .select('id')
        .eq('course_id', courseId)
        .order('order')
        .limit(1)
        .single()

      if (lessonError || !firstLesson) {
        return errorResponse('Course has no lessons', 400)
      }

      // Create enrollment (initial progress entry)
      const { data: enrollment, error: enrollmentError } = await supabase
        .from('user_progress')
        .insert({
          user_id: user.id,
          course_id: courseId,
          lesson_id: firstLesson.id,
          completed: false,
          watch_time: 0,
        })
        .select()
        .single()

      if (enrollmentError) {
        console.error('Enrollment error:', enrollmentError)
        return errorResponse('Failed to enroll in course', 500)
      }

      return successResponse(
        {
          enrolled: true,
          courseId,
          courseTitle: course.title,
          enrollmentId: enrollment.id,
          firstLessonId: firstLesson.id,
        },
        'Successfully enrolled in course'
      )

    } catch (error) {
      console.error('Course enrollment API error:', error)
      return errorResponse('Internal server error', 500)
    }
  })
}