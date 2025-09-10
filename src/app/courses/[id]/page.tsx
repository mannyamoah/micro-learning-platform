import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Play, Clock, BookOpen } from 'lucide-react'
import { formatDuration } from '@/lib/utils'

// Simple course data for MVP
const courseData = {
  '1': {
    id: '1',
    title: 'Property Investment Basics',
    description: 'Learn the fundamentals of property investment in 30 minutes.',
    duration: 1800,
    lessons: [
      { id: 'lesson-1', title: 'Introduction to Property Investment', duration: 360 },
      { id: 'lesson-2', title: 'Types of Property Investment', duration: 420 },
      { id: 'lesson-3', title: 'Financing Your First Property', duration: 480 },
      { id: 'lesson-4', title: 'Location Analysis', duration: 300 },
      { id: 'lesson-5', title: 'Making Your First Investment', duration: 240 }
    ]
  },
  '2': {
    id: '2',
    title: 'Buy-to-Let Essentials',
    description: 'Everything you need to know about buy-to-let property.',
    duration: 2100,
    lessons: [
      { id: 'lesson-6', title: 'Buy-to-Let Basics', duration: 300 },
      { id: 'lesson-7', title: 'Calculating Rental Yields', duration: 360 },
      { id: 'lesson-8', title: 'Finding Good Tenants', duration: 420 },
      { id: 'lesson-9', title: 'Property Management', duration: 480 },
      { id: 'lesson-10', title: 'Legal Requirements', duration: 300 },
      { id: 'lesson-11', title: 'Tax Considerations', duration: 240 }
    ]
  },
  '3': {
    id: '3',
    title: 'Market Research',
    description: 'How to research property markets effectively.',
    duration: 1500,
    lessons: [
      { id: 'lesson-12', title: 'Market Research Fundamentals', duration: 360 },
      { id: 'lesson-13', title: 'Using Property Data', duration: 420 },
      { id: 'lesson-14', title: 'Identifying Growth Areas', duration: 360 },
      { id: 'lesson-15', title: 'Investment Decision Making', duration: 360 }
    ]
  }
}

export default function CoursePage({ params }: { params: { id: string } }) {
  const course = courseData[params.id as keyof typeof courseData]
  
  if (!course) {
    return <div className="container mx-auto px-4 py-8">Course not found</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Course Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          <p className="text-xl text-muted-foreground mb-6">{course.description}</p>
          
          <div className="flex items-center space-x-6 mb-6">
            <div className="flex items-center">
              <Clock className="h-5 w-5 mr-2 text-muted-foreground" />
              <span>{formatDuration(course.duration)}</span>
            </div>
            <div className="flex items-center">
              <BookOpen className="h-5 w-5 mr-2 text-muted-foreground" />
              <span>{course.lessons.length} lessons</span>
            </div>
          </div>

          <Button size="lg">
            <Play className="mr-2 h-5 w-5" />
            Start Course
          </Button>
        </div>

        {/* Lessons List */}
        <Card>
          <CardHeader>
            <CardTitle>Course Lessons</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {course.lessons.map((lesson, index) => (
                <div 
                  key={lesson.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted cursor-pointer"
                  onClick={() => window.location.href = `/lessons/${lesson.id}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-medium">{lesson.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {formatDuration(lesson.duration)}
                      </p>
                    </div>
                  </div>
                  <Play className="h-5 w-5 text-muted-foreground" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}