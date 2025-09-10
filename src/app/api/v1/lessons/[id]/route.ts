import { NextRequest } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { errorResponse, successResponse, withAuth, handleCors } from '@/lib/api-utils'

export async function OPTIONS(request: NextRequest) {
  return handleCors(request) || new Response(null, { status: 200 })
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const corsResponse = handleCors(request)
  if (corsResponse) return corsResponse

  return withAuth(request, async (request, user) => {
    try {
      const { id: lessonId } = params
      const supabase = createServerSupabaseClient()

      // Get lesson details with course info
      const { data: lesson, error: lessonError } = await supabase
        .from('lessons')
        .select(`
          *,
          courses!inner (
            id,
            title,
            is_published
          )
        `)
        .eq('id', lessonId)
        .single()

      if (lessonError || !lesson) {
        return errorResponse('Lesson not found', 404)
      }

      // Check if course is published
      if (!lesson.courses.is_published) {
        return errorResponse('Course is not available', 403)
      }

      // Check if user is enrolled in the course
      const { data: enrollment } = await supabase
        .from('user_progress')
        .select('id')
        .eq('user_id', user.id)
        .eq('course_id', lesson.course_id)
        .limit(1)
        .single()

      if (!enrollment) {
        return errorResponse('You must be enrolled in the course to access this lesson', 403)
      }

      // Get user progress for this lesson
      const { data: progress } = await supabase
        .from('user_progress')
        .select('completed, watch_time, quiz_score, completed_at')
        .eq('user_id', user.id)
        .eq('lesson_id', lessonId)
        .single()

      // Get next and previous lessons
      const { data: siblings } = await supabase
        .from('lessons')
        .select('id, title, order')
        .eq('course_id', lesson.course_id)
        .order('order')

      const currentIndex = siblings?.findIndex(s => s.id === lessonId) || 0
      const nextLesson = siblings && currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null
      const previousLesson = siblings && currentIndex > 0 ? siblings[currentIndex - 1] : null

      // Transform lesson data
      const transformedLesson = {
        id: lesson.id,
        title: lesson.title,
        description: lesson.description,
        videoUrl: lesson.video_url,
        duration: lesson.duration,
        order: lesson.order,
        resources: lesson.resources || [],
        courseId: lesson.course_id,
        courseTitle: lesson.courses.title,
        progress: {
          completed: progress?.completed || false,
          watchTime: progress?.watch_time || 0,
          quizScore: progress?.quiz_score,
          completedAt: progress?.completed_at,
        },
        navigation: {
          nextLesson: nextLesson ? {
            id: nextLesson.id,
            title: nextLesson.title
          } : null,
          previousLesson: previousLesson ? {
            id: previousLesson.id,
            title: previousLesson.title
          } : null,
        },
      }

      return successResponse(transformedLesson, 'Lesson details fetched successfully')

    } catch (error) {
      console.error('Lesson details API error:', error)
      return errorResponse('Internal server error', 500)
    }
  })
}