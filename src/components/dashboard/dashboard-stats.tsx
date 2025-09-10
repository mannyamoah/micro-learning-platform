import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  BookOpen, 
  Clock, 
  Trophy, 
  Flame,
  TrendingUp,
  CheckCircle
} from 'lucide-react'

interface DashboardStatsProps {
  stats: {
    coursesEnrolled: number
    coursesCompleted: number
    lessonsCompleted: number
    totalWatchTime: number // in seconds
    activeDaysThisWeek: number
    currentStreak: number
    totalPoints: number
  }
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`
    }
    return `${minutes}m`
  }

  const completionRate = stats.coursesEnrolled > 0 
    ? Math.round((stats.coursesCompleted / stats.coursesEnrolled) * 100)
    : 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Courses Progress */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Courses</CardTitle>
          <BookOpen className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.coursesCompleted}/{stats.coursesEnrolled}</div>
          <div className="mt-2 space-y-2">
            <Progress value={completionRate} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {completionRate}% completion rate
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Learning Time */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Time Learned</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatTime(stats.totalWatchTime)}</div>
          <div className="flex items-center space-x-2 mt-2">
            <TrendingUp className="h-3 w-3 text-accent" />
            <p className="text-xs text-muted-foreground">
              {stats.activeDaysThisWeek} active days this week
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Learning Streak */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Learning Streak</CardTitle>
          <Flame className="h-4 w-4 text-orange-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold flex items-center space-x-1">
            <span>{stats.currentStreak}</span>
            <Flame className="h-5 w-5 text-orange-500" />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {stats.currentStreak === 1 ? 'day' : 'days'} in a row
          </p>
        </CardContent>
      </Card>

      {/* Points & Achievements */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Points</CardTitle>
          <Trophy className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-yellow-600">{stats.totalPoints.toLocaleString()}</div>
          <div className="flex items-center space-x-1 mt-2">
            <Badge variant="secondary" className="text-xs">
              Level {Math.floor(stats.totalPoints / 1000) + 1}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}