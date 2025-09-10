import { NextRequest } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { errorResponse, successResponse, handleCors } from '@/lib/api-utils'

export async function OPTIONS(request: NextRequest) {
  return handleCors(request) || new Response(null, { status: 200 })
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const corsResponse = handleCors(request)
    if (corsResponse) return corsResponse

    const { id } = params
    const supabase = createServerSupabaseClient()

    // Get course details
    const { data: course, error: courseError } = await supabase
      .from('courses')
      .select('*')
      .eq('id', id)
      .eq('is_published', true)
      .single()

    if (courseError || !course) {
      return errorResponse('Course not found', 404)
    }

    // Get course lessons
    const { data: lessons, error: lessonsError } = await supabase
      .from('lessons')
      .select('id, title, description, duration, order, resources')
      .eq('course_id', id)
      .order('order')

    if (lessonsError) {
      console.error('Lessons fetch error:', lessonsError)
      return errorResponse('Failed to fetch course lessons', 500)
    }

    // Transform lessons data
    const transformedLessons = lessons?.map(lesson => ({
      id: lesson.id,
      title: lesson.title,
      description: lesson.description,
      duration: lesson.duration,
      order: lesson.order,
      resources: lesson.resources || [],
    })) || []

    // Transform course data
    const transformedCourse = {
      id: course.id,
      title: course.title,
      description: course.description,
      thumbnail: course.thumbnail_url,
      difficulty: course.difficulty,
      duration: course.duration,
      lessonCount: course.lesson_count,
      lessons: transformedLessons,
      createdAt: course.created_at,
      updatedAt: course.updated_at,
    }

    return successResponse(transformedCourse, 'Course details fetched successfully')

  } catch (error) {
    console.error('Course details API error:', error)
    return errorResponse('Internal server error', 500)
  }
}