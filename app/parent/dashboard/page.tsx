"use client"

import { useProtectedRoute } from "@/lib/hooks/use-protected-route"
import { Navbar } from "@/components/layouts/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, BookOpen, Calendar, AlertCircle } from "lucide-react"
import Link from "next/link"
import { Loader2 } from "lucide-react"

export default function ParentDashboard() {
  const { user, loading } = useProtectedRoute(["parent"])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Parent Portal</h1>
          <p className="text-muted-foreground">Monitor your child's progress</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Fees</CardTitle>
              <AlertCircle className="h-4 w-4 text-red-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">₹5,000</div>
              <p className="text-xs text-muted-foreground">Due this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">92%</div>
              <p className="text-xs text-muted-foreground">Current month average</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Last Exam</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-xs text-muted-foreground">Average score</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Class</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">X</div>
              <p className="text-xs text-muted-foreground">Section A</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Child's Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/parent/child-profile">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  View Child Profile
                </Button>
              </Link>
              <Link href="/student/results">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  View Academic Results
                </Button>
              </Link>
              <Link href="/student/fees">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  View Fee Status
                </Button>
              </Link>
              <Link href="/student/attendance">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  View Attendance
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Announcements</CardTitle>
              <CardDescription>Latest school updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <p className="font-medium">Sports Day Announcement</p>
                <p className="text-muted-foreground text-xs">3 days ago</p>
              </div>
              <div className="space-y-2 text-sm">
                <p className="font-medium">Exam Schedule Released</p>
                <p className="text-muted-foreground text-xs">1 week ago</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
