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
      const { id: lessonId } = params
      const { quizScore } = await request.json()

      const supabase = createServerSupabaseClient()

      // Get lesson details
      const { data: lesson, error: lessonError } = await supabase
        .from('lessons')
        .select('course_id, title, duration')
        .eq('id', lessonId)
        .single()

      if (lessonError || !lesson) {
        return errorResponse('Lesson not found', 404)
      }

      // Check if user is enrolled
      const { data: enrollment } = await supabase
        .from('user_progress')
        .select('id, watch_time')
        .eq('user_id', user.id)
        .eq('course_id', lesson.course_id)
        .eq('lesson_id', lessonId)
        .single()

      if (!enrollment) {
        return errorResponse('You must be enrolled in the course to complete this lesson', 403)
      }

      // Update progress to completed
      const updateData: any = {
        completed: true,
        completed_at: new Date().toISOString(),
        // Ensure watch time is at least set to duration if not already higher
        watch_time: Math.max(enrollment.watch_time || 0, lesson.duration),
      }

      // Add quiz score if provided
      if (typeof quizScore === 'number' && quizScore >= 0 && quizScore <= 100) {
        updateData.quiz_score = quizScore
      }

      const { data: updatedProgress, error: updateError } = await supabase
        .from('user_progress')
        .update(updateData)
        .eq('user_id', user.id)
        .eq('lesson_id', lessonId)
        .select()
        .single()

      if (updateError) {
        console.error('Lesson completion error:', updateError)
        return errorResponse('Failed to complete lesson', 500)
      }

      // Check if course is now completed
      const { data: courseProgress } = await supabase
        .from('user_progress')
        .select('completed')
        .eq('user_id', user.id)
        .eq('course_id', lesson.course_id)

      const totalLessons = courseProgress?.length || 0
      const completedLessons = courseProgress?.filter(p => p.completed).length || 0
      const courseCompleted = totalLessons > 0 && completedLessons === totalLessons

      return successResponse({
        lessonId,
        lessonTitle: lesson.title,
        completed: true,
        completedAt: updatedProgress.completed_at,
        quizScore: updatedProgress.quiz_score,
        courseProgress: {
          completed: completedLessons,
          total: totalLessons,
          percentage: Math.round((completedLessons / totalLessons) * 100),
          courseCompleted,
        },
      }, 'Lesson completed successfully')

    } catch (error) {
      console.error('Lesson completion API error:', error)
      return errorResponse('Internal server error', 500)
    }
  })
}