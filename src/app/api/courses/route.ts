import { NextResponse } from 'next/server'
import { coursesApi } from '@/lib/supabase'

export async function GET() {
  try {
    const courses = await coursesApi.getAll()
    return NextResponse.json(courses)
  } catch (error) {
    console.error('Error fetching courses:', error)
    return NextResponse.json(
      { error: 'Failed to fetch courses' },
      { status: 500 }
    )
  }
}