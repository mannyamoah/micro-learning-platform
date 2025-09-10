export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  experienceLevel: 'beginner' | 'intermediate' | 'advanced'
  createdAt: string
  updatedAt: string
}

export interface Course {
  id: string
  title: string
  description: string
  thumbnail: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: number
  lessonCount: number
  isPublished: boolean
  createdAt: string
  updatedAt: string
}

export interface Lesson {
  id: string
  courseId: string
  title: string
  description: string
  videoUrl: string
  duration: number
  order: number
  resources: Resource[]
  quizzes: Quiz[]
  createdAt: string
  updatedAt: string
}

export interface Resource {
  id: string
  lessonId: string
  title: string
  type: 'pdf' | 'checklist' | 'template' | 'link'
  url: string
}

export interface Quiz {
  id: string
  lessonId: string
  questions: QuizQuestion[]
}

export interface QuizQuestion {
  id: string
  question: string
  type: 'multiple-choice' | 'true-false'
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface UserProgress {
  id: string
  userId: string
  courseId: string
  lessonId: string
  completed: boolean
  watchTime: number
  quizScore?: number
  completedAt?: string
}

export interface Certificate {
  id: string
  userId: string
  courseId: string
  issuedAt: string
  certificateUrl: string
}

export interface LearningStreak {
  id: string
  userId: string
  currentStreak: number
  longestStreak: number
  lastLearningDate: string
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  type: 'course_completion' | 'streak' | 'quiz_score' | 'time_spent'
}

export interface UserAchievement {
  id: string
  userId: string
  achievementId: string
  earnedAt: string
}