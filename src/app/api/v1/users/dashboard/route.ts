import { NextRequest } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase'
import { errorResponse, successResponse, withAuth, handleCors } from '@/lib/api-utils'

export async function OPTIONS(request: NextRequest) {
  return handleCors(request) || new Response(null, { status: 200 })
}

export async function GET(request: NextRequest) {
  const corsResponse = handleCors(request)
  if (corsResponse) return corsResponse

  return withAuth(request, async (request, user) => {
    try {
      const supabase = createServerSupabaseClient()

      // Get user's enrolled courses with progress
      const { data: enrolledCourses, error: coursesError } = await supabase
        .from('user_progress')
        .select(`
          course_id,
          courses!inner (
            id,
            title,
            description,
            thumbnail_url,
            difficulty,
            lesson_count,
            duration
          )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (coursesError) {
        console.error('Enrolled courses error:', coursesError)
        return errorResponse('Failed to fetch enrolled courses', 500)
      }

      // Get unique courses (remove duplicates from multiple lesson progress entries)
      const uniqueCourses = enrolledCourses?.reduce((acc, current) => {
        const existingCourse = acc.find(course => course.course_id === current.course_id)
        if (!existingCourse) {
          acc.push(current)
        }
        return acc
      }, [] as typeof enrolledCourses) || []

      // For each course, calculate progress
      const coursesWithProgress = await Promise.all(
        uniqueCourses.map(async (enrollment) => {
          const courseId = enrollment.course_id
          const course = enrollment.courses

          // Get progress for all lessons in this course
          const { data: progress } = await supabase
            .from('user_progress')
            .select('completed, watch_time')
            .eq('user_id', user.id)
            .eq('course_id', courseId)

          const completedLessons = progress?.filter(p => p.completed).length || 0
          const totalWatchTime = progress?.reduce((sum, p) => sum + (p.watch_time || 0), 0) || 0
          const progressPercentage = course.lesson_count > 0 ? 
            Math.round((completedLessons / course.lesson_count) * 100) : 0

          return {
            id: course.id,
            title: course.title,
            description: course.description,
            thumbnail: course.thumbnail_url,
            difficulty: course.difficulty,
            totalLessons: course.lesson_count,
            completedLessons,
            progressPercentage,
            totalWatchTime,
            duration: course.duration,
            isCompleted: progressPercentage === 100,
          }
        })
      )

      // Calculate overall stats
      const totalCoursesEnrolled = coursesWithProgress.length
      const totalCoursesCompleted = coursesWithProgress.filter(c => c.isCompleted).length
      const totalLessonsCompleted = coursesWithProgress.reduce((sum, c) => sum + c.completedLessons, 0)
      const totalWatchTime = coursesWithProgress.reduce((sum, c) => sum + c.totalWatchTime, 0)

      // Get learning streak (simplified - just count days with activity)
      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

      const { data: recentActivity } = await supabase
        .from('user_progress')
        .select('completed_at')
        .eq('user_id', user.id)
        .not('completed_at', 'is', null)
        .gte('completed_at', sevenDaysAgo.toISOString())

      const activeDays = new Set(
        recentActivity?.map(activity => 
          activity.completed_at?.split('T')[0]
        ).filter(Boolean)
      ).size

      // Get recommended courses (not enrolled, matching user's experience level)
      const { data: userProfile } = await supabase
        .from('users')
        .select('experience_level')
        .eq('id', user.id)
        .single()

      const enrolledCourseIds = uniqueCourses.map(c => c.course_id)
      
      const { data: recommendedCourses } = await supabase
        .from('courses')
        .select('id, title, description, thumbnail_url, difficulty, lesson_count, duration')
        .eq('is_published', true)
        .eq('difficulty', userProfile?.experience_level || 'beginner')
        .not('id', 'in', `(${enrolledCourseIds.join(',') || "''"})`)
        .limit(3)

      const transformedRecommendations = recommendedCourses?.map(course => ({
        id: course.id,
        title: course.title,
        description: course.description,
        thumbnail: course.thumbnail_url,
        difficulty: course.difficulty,
        lessonCount: course.lesson_count,
        duration: course.duration,
      })) || []

      return successResponse({
        stats: {
          coursesEnrolled: totalCoursesEnrolled,
          coursesCompleted: totalCoursesCompleted,
          lessonsCompleted: totalLessonsCompleted,
          totalWatchTime,
          activeDaysThisWeek: activeDays,
        },
        enrolledCourses: coursesWithProgress,
        recommendedCourses: transformedRecommendations,
      }, 'Dashboard data fetched successfully')

    } catch (error) {
      console.error('Dashboard API error:', error)
      return errorResponse('Internal server error', 500)
    }
  })
}