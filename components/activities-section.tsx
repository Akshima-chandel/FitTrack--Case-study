"use client"

import React from "react"

import { useState } from "react"
import { Plus, Dumbbell, Bike, PersonStanding, Waves, Trash2, Clock, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface Activity {
  id: number
  type: string
  duration: number
  calories: number
  date: string
  icon: typeof Dumbbell
}

const activityIcons: Record<string, typeof Dumbbell> = {
  running: PersonStanding,
  cycling: Bike,
  swimming: Waves,
  weights: Dumbbell,
}

const activityCalories: Record<string, number> = {
  running: 10,
  cycling: 8,
  swimming: 12,
  weights: 6,
}

const initialActivities: Activity[] = [
  { id: 1, type: "running", duration: 30, calories: 300, date: "Today, 7:30 AM", icon: PersonStanding },
  { id: 2, type: "weights", duration: 45, calories: 270, date: "Today, 6:00 AM", icon: Dumbbell },
  { id: 3, type: "cycling", duration: 60, calories: 480, date: "Yesterday, 5:00 PM", icon: Bike },
  { id: 4, type: "swimming", duration: 40, calories: 480, date: "Yesterday, 8:00 AM", icon: Waves },
]

export function ActivitiesSection() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities)
  const [activityType, setActivityType] = useState("")
  const [duration, setDuration] = useState("")

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault()
    if (!activityType || !duration) return

    const durationNum = parseInt(duration)
    const caloriesBurned = durationNum * (activityCalories[activityType] || 8)

    const newActivity: Activity = {
      id: Date.now(),
      type: activityType,
      duration: durationNum,
      calories: caloriesBurned,
      date: "Just now",
      icon: activityIcons[activityType] || Dumbbell,
    }

    setActivities([newActivity, ...activities])
    setActivityType("")
    setDuration("")
  }

  const handleDeleteActivity = (id: number) => {
    setActivities(activities.filter((a) => a.id !== id))
  }

  const formatActivityType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1)
  }

  const totalCalories = activities.reduce((sum, a) => sum + a.calories, 0)
  const totalDuration = activities.reduce((sum, a) => sum + a.duration, 0)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Activities</h1>
        <p className="text-muted-foreground mt-1">Track and manage your daily fitness activities</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="py-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalDuration} min</p>
                <p className="text-sm text-muted-foreground">Total Duration</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-orange-500/5 border-orange-500/20">
          <CardContent className="py-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-orange-500/10">
                <Flame className="h-6 w-6 text-orange-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalCalories} cal</p>
                <p className="text-sm text-muted-foreground">Total Calories Burned</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Add Activity Form */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-primary" />
              Add Activity
            </CardTitle>
            <CardDescription>Log a new fitness activity</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddActivity} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="activity-type">Activity Type</Label>
                <Select value={activityType} onValueChange={setActivityType}>
                  <SelectTrigger id="activity-type">
                    <SelectValue placeholder="Select activity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="running">
                      <span className="flex items-center gap-2">
                        <PersonStanding className="h-4 w-4" />
                        Running
                      </span>
                    </SelectItem>
                    <SelectItem value="cycling">
                      <span className="flex items-center gap-2">
                        <Bike className="h-4 w-4" />
                        Cycling
                      </span>
                    </SelectItem>
                    <SelectItem value="swimming">
                      <span className="flex items-center gap-2">
                        <Waves className="h-4 w-4" />
                        Swimming
                      </span>
                    </SelectItem>
                    <SelectItem value="weights">
                      <span className="flex items-center gap-2">
                        <Dumbbell className="h-4 w-4" />
                        Weight Training
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  placeholder="30"
                  min="1"
                  max="300"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>

              {activityType && duration && (
                <div className="p-3 rounded-lg bg-muted text-sm">
                  <p className="text-muted-foreground">
                    Estimated calories:{" "}
                    <span className="font-semibold text-foreground">
                      {parseInt(duration) * (activityCalories[activityType] || 8)} cal
                    </span>
                  </p>
                </div>
              )}

              <Button type="submit" className="w-full" disabled={!activityType || !duration}>
                <Plus className="h-4 w-4 mr-2" />
                Add Activity
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Activities List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Your logged fitness activities</CardDescription>
          </CardHeader>
          <CardContent>
            {activities.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Dumbbell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No activities logged yet</p>
                <p className="text-sm">Start by adding your first activity!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {activities.map((activity) => {
                  const Icon = activity.icon
                  return (
                    <div
                      key={activity.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground">
                          {formatActivityType(activity.type)}
                        </h4>
                        <p className="text-sm text-muted-foreground">{activity.date}</p>
                      </div>
                      <div className="hidden sm:flex items-center gap-6 text-sm">
                        <div className="text-center">
                          <p className="font-medium text-foreground">{activity.duration} min</p>
                          <p className="text-xs text-muted-foreground">Duration</p>
                        </div>
                        <div className="text-center">
                          <p className="font-medium text-foreground">{activity.calories} cal</p>
                          <p className="text-xs text-muted-foreground">Calories</p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => handleDeleteActivity(activity.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
