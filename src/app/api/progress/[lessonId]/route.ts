import { NextResponse } from 'next/server'
import { progressApi, authApi } from '@/lib/supabase'

export async function POST(
  request: Request,
  { params }: { params: { lessonId: string } }
) {
  try {
    // Get current user (in real app, this would come from session/auth middleware)
    const user = await authApi.getCurrentUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { progressPercent, completed } = await request.json()

    // Update lesson progress
    const lessonProgress = await progressApi.updateLessonProgress(
      user.id,
      params.lessonId,
      progressPercent,
      completed || false
    )

    // If lesson is completed, update course progress
    if (completed) {
      // Get lesson to find course_id (in real app, you'd pass this or query it)
      const lesson = await progressApi.getLessonProgress(user.id, params.lessonId)
      if (lesson) {
        // You'd need to get the course_id from the lesson here
        // For MVP, we'll skip automatic course progress calculation
      }
    }

    return NextResponse.json(lessonProgress)
  } catch (error) {
    console.error('Error updating progress:', error)
    return NextResponse.json(
      { error: 'Failed to update progress' },
      { status: 500 }
    )
  }
}

export async function GET(
  request: Request,
  { params }: { params: { lessonId: string } }
) {
  try {
    const user = await authApi.getCurrentUser()
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const progress = await progressApi.getLessonProgress(user.id, params.lessonId)
    return NextResponse.json(progress || { progress_percent: 0, completed: false })
  } catch (error) {
    console.error('Error fetching progress:', error)
    return NextResponse.json(
      { error: 'Failed to fetch progress' },
      { status: 500 }
    )
  }
}