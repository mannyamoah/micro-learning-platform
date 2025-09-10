import { NextRequest } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { errorResponse, successResponse, paginatedResponse, getQueryParams, handleCors } from '@/lib/api-utils'

export async function OPTIONS(request: NextRequest) {
  return handleCors(request) || new Response(null, { status: 200 })
}

export async function GET(request: NextRequest) {
  try {
    const corsResponse = handleCors(request)
    if (corsResponse) return corsResponse

    const { page, limit, search, filter, sort } = getQueryParams(request)
    const supabase = createServerSupabaseClient()

    // Build query
    let query = supabase
      .from('courses')
      .select('*', { count: 'exact' })
      .eq('is_published', true)

    // Apply search filter
    if (search) {
      query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%`)
    }

    // Apply difficulty filter
    if (filter && ['beginner', 'intermediate', 'advanced'].includes(filter)) {
      query = query.eq('difficulty', filter)
    }

    // Apply sorting
    if (sort) {
      const [field, order] = sort.split(':')
      const validFields = ['title', 'difficulty', 'duration', 'created_at', 'lesson_count']
      const validOrder = ['asc', 'desc'].includes(order) ? order : 'asc'
      
      if (validFields.includes(field)) {
        query = query.order(field, { ascending: validOrder === 'asc' })
      }
    } else {
      // Default sorting
      query = query.order('created_at', { ascending: false })
    }

    // Apply pagination
    const from = (page - 1) * limit
    const to = from + limit - 1
    query = query.range(from, to)

    const { data: courses, error, count } = await query

    if (error) {
      console.error('Courses fetch error:', error)
      return errorResponse('Failed to fetch courses', 500)
    }

    // Transform data for API response
    const transformedCourses = courses?.map(course => ({
      id: course.id,
      title: course.title,
      description: course.description,
      thumbnail: course.thumbnail_url,
      difficulty: course.difficulty,
      duration: course.duration,
      lessonCount: course.lesson_count,
      createdAt: course.created_at,
      updatedAt: course.updated_at,
    })) || []

    return paginatedResponse(
      transformedCourses,
      page,
      limit,
      count || 0,
      'Courses fetched successfully'
    )

  } catch (error) {
    console.error('Courses API error:', error)
    return errorResponse('Internal server error', 500)
  }
}