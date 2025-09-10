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
      const { watchTime, completed } = await request.json()

      // Validation
      if (typeof watchTime !== 'number' || watchTime < 0) {
        return errorResponse('Valid watch time is required', 400)
      }

      const supabase = createServerSupabaseClient()

      // Get lesson details to validate course enrollment
      const { data: lesson, error: lessonError } = await supabase
        .from('lessons')
        .select('course_id, duration')
        .eq('id', lessonId)
        .single()

      if (lessonError || !lesson) {
        return errorResponse('Lesson not found', 404)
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
        return errorResponse('You must be enrolled in the course to update progress', 403)
      }

      // Validate watch time doesn't exceed lesson duration (with some buffer)
      if (watchTime > lesson.duration + 30) {
        return errorResponse('Watch time cannot exceed lesson duration', 400)
      }

      // Auto-complete if watch time is >= 90% of lesson duration
      const shouldAutoComplete = watchTime >= (lesson.duration * 0.9)
      const isCompleted = completed || shouldAutoComplete

      // Update or create progress record
      const { data: progress, error: progressError } = await supabase
        .from('user_progress')
        .upsert({
          user_id: user.id,
          course_id: lesson.course_id,
          lesson_id: lessonId,
          watch_time: watchTime,
          completed: isCompleted,
          completed_at: isCompleted ? new Date().toISOString() : null,
        })
        .select()
        .single()

      if (progressError) {
        console.error('Progress update error:', progressError)
        return errorResponse('Failed to update progress', 500)
      }

      return successResponse({
        lessonId,
        watchTime: progress.watch_time,
        completed: progress.completed,
        completedAt: progress.completed_at,
        autoCompleted: shouldAutoComplete && !completed,
      }, `Progress ${isCompleted ? 'completed' : 'updated'} successfully`)

    } catch (error) {
      console.error('Lesson progress API error:', error)
      return errorResponse('Internal server error', 500)
    }
  })
}