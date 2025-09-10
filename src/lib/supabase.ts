import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types for MVP
export interface Course {
  id: string
  title: string
  description: string | null
  duration: number
  lesson_count: number
  thumbnail: string | null
  difficulty: string
  is_published: boolean
  created_at: string
  lessons?: Lesson[]
}

export interface Lesson {
  id: string
  course_id: string
  title: string
  duration: number
  video_url: string | null
  order_number: number
  created_at: string
}

export interface UserProgress {
  id: string
  user_id: string
  course_id: string
  progress_percent: number
  completed_at: string | null
  updated_at: string
}

export interface LessonProgress {
  id: string
  user_id: string
  lesson_id: string
  progress_percent: number
  completed: boolean
  updated_at: string
}

// API functions
export const coursesApi = {
  // Get all published courses
  async getAll(): Promise<Course[]> {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: true })

    if (error) throw error
    return data || []
  },

  // Get single course with lessons
  async getById(id: string): Promise<Course | null> {
    const { data, error } = await supabase
      .from('courses')
      .select(`
        *,
        lessons (
          id,
          title,
          duration,
          video_url,
          order_number
        )
      `)
      .eq('id', id)
      .eq('is_published', true)
      .single()

    if (error) throw error
    
    // Sort lessons by order_number
    if (data?.lessons) {
      data.lessons = data.lessons.sort((a: any, b: any) => a.order_number - b.order_number)
    }
    
    return data
  }
}

export const lessonsApi = {
  // Get single lesson
  async getById(id: string): Promise<Lesson | null> {
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  // Get lesson with course info
  async getWithCourse(id: string) {
    const { data, error } = await supabase
      .from('lessons')
      .select(`
        *,
        courses (
          id,
          title,
          lessons (
            id,
            title,
            order_number
          )
        )
      `)
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  }
}

export const progressApi = {
  // Get user's course progress
  async getCourseProgress(userId: string, courseId: string): Promise<UserProgress | null> {
    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('course_id', courseId)
      .single()

    if (error && error.code !== 'PGRST116') throw error // PGRST116 = no rows
    return data
  },

  // Get user's lesson progress
  async getLessonProgress(userId: string, lessonId: string): Promise<LessonProgress | null> {
    const { data, error } = await supabase
      .from('lesson_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('lesson_id', lessonId)
      .single()

    if (error && error.code !== 'PGRST116') throw error
    return data
  },

  // Update lesson progress
  async updateLessonProgress(userId: string, lessonId: string, progressPercent: number, completed: boolean = false) {
    const { data, error } = await supabase
      .from('lesson_progress')
      .upsert({
        user_id: userId,
        lesson_id: lessonId,
        progress_percent: progressPercent,
        completed,
        updated_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) throw error
    return data
  },

  // Update course progress (calculated from lesson progress)
  async updateCourseProgress(userId: string, courseId: string) {
    // Get all lessons for this course
    const { data: lessons } = await supabase
      .from('lessons')
      .select('id')
      .eq('course_id', courseId)

    if (!lessons || lessons.length === 0) return

    // Get all lesson progress for this user/course
    const { data: lessonProgress } = await supabase
      .from('lesson_progress')
      .select('progress_percent, completed')
      .eq('user_id', userId)
      .in('lesson_id', lessons.map(l => l.id))

    if (!lessonProgress) return

    // Calculate overall progress
    const totalLessons = lessons.length
    const completedLessons = lessonProgress.filter(p => p.completed).length
    const progressPercent = Math.round((completedLessons / totalLessons) * 100)

    // Update course progress
    const { data, error } = await supabase
      .from('user_progress')
      .upsert({
        user_id: userId,
        course_id: courseId,
        progress_percent: progressPercent,
        completed_at: progressPercent === 100 ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .select()
      .single()

    if (error) throw error
    return data
  }
}

export const authApi = {
  // Get current user
  async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) throw error
    return user
  },

  // Sign up
  async signUp(email: string, password: string, firstName: string, lastName: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
          name: `${firstName} ${lastName}`
        }
      }
    })

    if (error) throw error
    return data
  },

  // Sign in
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) throw error
    return data
  },

  // Sign out
  async signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }
}