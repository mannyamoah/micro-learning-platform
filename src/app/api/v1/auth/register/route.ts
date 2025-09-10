import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient, supabaseAdmin } from '@/lib/supabase'
import { errorResponse, successResponse, handleCors } from '@/lib/api-utils'

export async function OPTIONS(request: NextRequest) {
  return handleCors(request) || new NextResponse(null, { status: 200 })
}

export async function POST(request: NextRequest) {
  try {
    const corsResponse = handleCors(request)
    if (corsResponse) return corsResponse

    const { email, password, firstName, lastName, experienceLevel } = await request.json()

    // Validation
    if (!email || !password) {
      return errorResponse('Email and password are required', 400)
    }

    if (!firstName || !lastName) {
      return errorResponse('First name and last name are required', 400)
    }

    if (!['beginner', 'intermediate', 'advanced'].includes(experienceLevel)) {
      return errorResponse('Valid experience level is required', 400)
    }

    if (password.length < 6) {
      return errorResponse('Password must be at least 6 characters', 400)
    }

    const supabase = createServerSupabaseClient()

    // Create auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
        },
      },
    })

    if (authError) {
      return errorResponse(authError.message, 400)
    }

    if (!authData.user) {
      return errorResponse('Registration failed', 400)
    }

    // Create user profile using service role (bypass RLS)
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('users')
      .insert({
        id: authData.user.id,
        email: authData.user.email!,
        first_name: firstName,
        last_name: lastName,
        experience_level: experienceLevel,
      })
      .select()
      .single()

    if (profileError) {
      console.error('Profile creation error:', profileError)
      // User was created in auth, but profile creation failed
      // In production, you might want to handle this with a cleanup process
    }

    return successResponse({
      user: {
        id: authData.user.id,
        email: authData.user.email,
        firstName,
        lastName,
        experienceLevel,
      },
      requiresEmailVerification: !authData.session,
    }, 'Registration successful')

  } catch (error) {
    console.error('Registration error:', error)
    return errorResponse('Internal server error', 500)
  }
}