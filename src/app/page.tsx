import { CourseCard } from '@/components/course/course-card'
import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'
import { Course } from '@/types'

// Simple MVP course data
const courses: Course[] = [
  {
    id: '1',
    title: 'Property Investment Basics',
    description: 'Learn the fundamentals of property investment in 30 minutes.',
    thumbnail: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=225&fit=crop',
    difficulty: 'beginner',
    duration: 1800,
    lessonCount: 5,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Buy-to-Let Essentials',
    description: 'Everything you need to know about buy-to-let property.',
    thumbnail: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=400&h=225&fit=crop',
    difficulty: 'beginner',
    duration: 2100,
    lessonCount: 6,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Market Research',
    description: 'How to research property markets effectively.',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=225&fit=crop',
    difficulty: 'intermediate',
    duration: 1500,
    lessonCount: 4,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Simple Hero */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Learn Property Investment
          </h1>
          <p className="text-xl mb-8">
            Quick, practical courses for busy investors
          </p>
          <Button size="lg" variant="secondary">
            <Play className="mr-2 h-5 w-5" />
            Start Learning
          </Button>
        </div>
      </section>

      {/* Simple Course Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Available Courses</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard 
                key={course.id} 
                course={course}
                onEnroll={(courseId) => {
                  window.location.href = `/courses/${courseId}`
                }}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}