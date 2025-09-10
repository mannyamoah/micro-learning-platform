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

      const { data: profile, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error) {
        return errorResponse('Profile not found', 404)
      }

      return successResponse({
        id: user.id,
        email: user.email,
        firstName: profile.first_name,
        lastName: profile.last_name,
        experienceLevel: profile.experience_level,
        createdAt: profile.created_at,
        updatedAt: profile.updated_at,
      })

    } catch (error) {
      console.error('Profile fetch error:', error)
      return errorResponse('Internal server error', 500)
    }
  })
}

export async function PUT(request: NextRequest) {
  const corsResponse = handleCors(request)
  if (corsResponse) return corsResponse

  return withAuth(request, async (request, user) => {
    try {
      const { firstName, lastName, experienceLevel } = await request.json()

      // Validation
      if (experienceLevel && !['beginner', 'intermediate', 'advanced'].includes(experienceLevel)) {
        return errorResponse('Valid experience level is required', 400)
      }

      const supabase = createServerSupabaseClient()

      const updateData: any = {}
      if (firstName) updateData.first_name = firstName
      if (lastName) updateData.last_name = lastName
      if (experienceLevel) updateData.experience_level = experienceLevel

      const { data: profile, error } = await supabase
        .from('users')
        .update(updateData)
        .eq('id', user.id)
        .select()
        .single()

      if (error) {
        return errorResponse('Failed to update profile', 400)
      }

      return successResponse({
        id: user.id,
        email: user.email,
        firstName: profile.first_name,
        lastName: profile.last_name,
        experienceLevel: profile.experience_level,
        updatedAt: profile.updated_at,
      }, 'Profile updated successfully')

    } catch (error) {
      console.error('Profile update error:', error)
      return errorResponse('Internal server error', 500)
    }
  })
}