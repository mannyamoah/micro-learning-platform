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
      const { id: courseId } = params
      const supabase = createServerSupabaseClient()

      // Get course details
      const { data: course, error: courseError } = await supabase
        .from('courses')
        .select('id, title, lesson_count')
        .eq('id', courseId)
        .eq('is_published', true)
        .single()

      if (courseError || !course) {
        return errorResponse('Course not found', 404)
      }

      // Get all lessons for the course
      const { data: lessons, error: lessonsError } = await supabase
        .from('lessons')
        .select('id, title, duration, order')
        .eq('course_id', courseId)
        .order('order')

      if (lessonsError) {
        console.error('Lessons fetch error:', lessonsError)
        return errorResponse('Failed to fetch course lessons', 500)
      }

      // Get user progress for all lessons in this course
      const { data: progress, error: progressError } = await supabase
        .from('user_progress')
        .select('lesson_id, completed, watch_time, quiz_score, completed_at')
        .eq('user_id', user.id)
        .eq('course_id', courseId)

      if (progressError) {
        console.error('Progress fetch error:', progressError)
        return errorResponse('Failed to fetch progress', 500)
      }

      // Create progress map for easy lookup
      const progressMap = new Map(
        progress?.map(p => [p.lesson_id, p]) || []
      )

      // Calculate overall progress
      const completedLessons = progress?.filter(p => p.completed).length || 0
      const totalLessons = lessons?.length || 0
      const progressPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

      // Calculate total watch time
      const totalWatchTime = progress?.reduce((sum, p) => sum + (p.watch_time || 0), 0) || 0

      // Transform lessons with progress data
      const lessonsWithProgress = lessons?.map(lesson => {
        const lessonProgress = progressMap.get(lesson.id)
        return {
          id: lesson.id,
          title: lesson.title,
          duration: lesson.duration,
          order: lesson.order,
          completed: lessonProgress?.completed || false,
          watchTime: lessonProgress?.watch_time || 0,
          quizScore: lessonProgress?.quiz_score,
          completedAt: lessonProgress?.completed_at,
        }
      }) || []

      return successResponse({
        courseId,
        courseTitle: course.title,
        totalLessons,
        completedLessons,
        progressPercentage,
        totalWatchTime,
        isEnrolled: progress && progress.length > 0,
        lessons: lessonsWithProgress,
      }, 'Course progress fetched successfully')

    } catch (error) {
      console.error('Course progress API error:', error)
      return errorResponse('Internal server error', 500)
    }
  })
}