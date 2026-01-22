"use client"

import { Footprints, Flame, Timer, TrendingUp, Target, Award } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

const statsData = [
  {
    title: "Daily Steps",
    value: "8,432",
    target: "10,000",
    progress: 84,
    icon: Footprints,
    description: "1,568 steps to go",
    trend: "+12% from yesterday",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    title: "Calories Burned",
    value: "1,847",
    target: "2,200",
    progress: 84,
    icon: Flame,
    description: "353 cal remaining",
    trend: "+8% from yesterday",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    title: "Workout Duration",
    value: "45",
    unit: "min",
    target: "60",
    progress: 75,
    icon: Timer,
    description: "15 min to reach goal",
    trend: "+5 min from yesterday",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
]

const weeklyData = [
  { day: "Mon", steps: 6500, calories: 1600 },
  { day: "Tue", steps: 8200, calories: 1850 },
  { day: "Wed", steps: 7800, calories: 1720 },
  { day: "Thu", steps: 9100, calories: 2100 },
  { day: "Fri", steps: 8432, calories: 1847 },
  { day: "Sat", steps: 0, calories: 0 },
  { day: "Sun", steps: 0, calories: 0 },
]

const achievements = [
  { title: "First 10K Steps", description: "Completed 10,000 steps in a day", earned: true },
  { title: "Week Warrior", description: "Workout 5 days in a row", earned: true },
  { title: "Calorie Crusher", description: "Burn 2,500 calories in a day", earned: false },
]

export function DashboardSection() {
  const maxSteps = Math.max(...weeklyData.map(d => d.steps))

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Good Morning, Alex!</h1>
        <p className="text-muted-foreground mt-1">{"Here's your fitness summary for today"}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {statsData.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                  {stat.unit && <span className="text-lg text-muted-foreground">{stat.unit}</span>}
                  <span className="text-sm text-muted-foreground">/ {stat.target}</span>
                </div>
                <Progress value={stat.progress} className="mt-3 h-2" />
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{stat.description}</span>
                  <span className="text-primary flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    {stat.trend}
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Weekly Progress & Achievements */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weekly Progress Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Weekly Progress
            </CardTitle>
            <CardDescription>Your step count this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between gap-2 h-48">
              {weeklyData.map((day) => (
                <div key={day.day} className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-full bg-muted rounded-t-md relative" style={{ height: '160px' }}>
                    <div
                      className="absolute bottom-0 w-full bg-primary rounded-t-md transition-all duration-500"
                      style={{ 
                        height: maxSteps > 0 ? `${(day.steps / maxSteps) * 100}%` : '0%',
                        minHeight: day.steps > 0 ? '8px' : '0'
                      }}
                    />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">{day.day}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-primary" />
                <span className="text-muted-foreground">Steps</span>
              </div>
              <div className="text-muted-foreground">
                Total: <span className="font-semibold text-foreground">40,032</span> steps
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              Achievements
            </CardTitle>
            <CardDescription>Your fitness milestones</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.title}
                className={`flex items-center gap-4 p-3 rounded-lg border transition-colors ${
                  achievement.earned
                    ? "bg-primary/5 border-primary/20"
                    : "bg-muted/50 border-border opacity-60"
                }`}
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    achievement.earned ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Award className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{achievement.title}</h4>
                  <p className="text-xs text-muted-foreground">{achievement.description}</p>
                </div>
                {achievement.earned && (
                  <span className="text-xs font-medium text-primary">Earned</span>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats Summary */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="py-6">
          <div className="grid gap-4 sm:grid-cols-3 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">5</p>
              <p className="text-sm text-muted-foreground">Day Streak</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">23</p>
              <p className="text-sm text-muted-foreground">Workouts This Month</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">12.5 kg</p>
              <p className="text-sm text-muted-foreground">Weight Lost</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
