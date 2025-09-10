import { Course } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Clock, Users, BookOpen } from 'lucide-react'
import { formatDuration } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

interface CourseCardProps {
  course: Course
  progress?: number
  isEnrolled?: boolean
  onEnroll?: (courseId: string) => void
  onContinue?: (courseId: string) => void
}

export function CourseCard({ 
  course, 
  progress = 0, 
  isEnrolled = false,
  onEnroll,
  onContinue
}: CourseCardProps) {
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800'
  }

  return (
    <Card className="h-full hover:shadow-lg transition-shadow">
      <div className="aspect-video bg-muted rounded-t-lg relative overflow-hidden">
        {course.thumbnail ? (
          <img 
            src={course.thumbnail} 
            alt={course.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <BookOpen className="h-12 w-12 text-muted-foreground" />
          </div>
        )}
        <div className="absolute top-2 right-2">
          <Badge className={difficultyColors[course.difficulty]}>
            {course.difficulty}
          </Badge>
        </div>
      </div>
      
      <CardHeader>
        <CardTitle className="text-lg line-clamp-2">{course.title}</CardTitle>
        <CardDescription className="line-clamp-3">
          {course.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {formatDuration(course.duration)}
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            {course.lessonCount} lessons
          </div>
        </div>

        {isEnrolled && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
        )}

        <Button 
          className="w-full"
          onClick={() => {
            if (isEnrolled) {
              onContinue?.(course.id)
            } else {
              onEnroll?.(course.id)
            }
          }}
        >
          {isEnrolled ? 'Continue Learning' : 'Start Course'}
        </Button>
      </CardContent>
    </Card>
  )
}