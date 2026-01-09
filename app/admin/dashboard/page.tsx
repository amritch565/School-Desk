"use client"

import { useProtectedRoute } from "@/lib/hooks/use-protected-route"
import { Navbar } from "@/components/layouts/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, BookOpen, Calendar, DollarSign } from "lucide-react"
import Link from "next/link"
import { Loader2 } from "lucide-react"
import { useState, useEffect } from "react"

export default function AdminDashboard() {
  const { user, loading } = useProtectedRoute(["admin", "super_admin"])
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalClasses: 0,
    totalFees: 0,
  })

  useEffect(() => {
    if (!loading && user) {
      // Fetch dashboard stats
      fetchStats()
    }
  }, [loading, user])

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("accessToken")
      const [studentsRes, classesRes] = await Promise.all([
        fetch("/api/students?limit=1", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("/api/classes", { headers: { Authorization: `Bearer ${token}` } }),
      ])

      if (studentsRes.ok && classesRes.ok) {
        const studentsData = await studentsRes.json()
        const classesData = await classesRes.json()

        setStats({
          totalStudents: studentsData.pagination?.total || 0,
          totalTeachers: 0,
          totalClasses: classesData.length || 0,
          totalFees: 0,
        })
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error)
    }
  }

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
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalStudents}</div>
              <p className="text-xs text-muted-foreground">Active students</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Teachers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalTeachers}</div>
              <p className="text-xs text-muted-foreground">Active teachers</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalClasses}</div>
              <p className="text-xs text-muted-foreground">Classes available</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Fees Due</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalFees}</div>
              <p className="text-xs text-muted-foreground">Pending payments</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/admin/students">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Manage Students
                </Button>
              </Link>
              <Link href="/admin/teachers">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Manage Teachers
                </Button>
              </Link>
              <Link href="/admin/classes">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Manage Classes
                </Button>
              </Link>
              <Link href="/admin/attendance">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  View Attendance
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>School Setup</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/admin/academic-years">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Academic Years
                </Button>
              </Link>
              <Link href="/admin/school">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  School Settings
                </Button>
              </Link>
              <Link href="/admin/notices">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Send Notices
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
