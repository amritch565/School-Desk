"use client"

import { useState, useEffect } from "react"
import { useProtectedRoute } from "@/lib/hooks/use-protected-route"
import { Navbar } from "@/components/layouts/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Loader2 } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const COLORS = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b"]

export default function AnalyticsDashboard() {
  const { user, loading } = useProtectedRoute(["admin", "super_admin"])
  const [stats, setStats] = useState({
    studentGrowth: [],
    attendanceRate: [],
    feeCollection: [],
    classDistribution: [],
  })
  const [dataLoading, setDataLoading] = useState(true)

  useEffect(() => {
    if (!loading && user) {
      fetchAnalytics()
    }
  }, [loading, user])

  const fetchAnalytics = async () => {
    try {
      // Mock data for analytics - in production, these would come from aggregated queries
      const mockData = {
        studentGrowth: [
          { month: "Jan", students: 120, target: 150 },
          { month: "Feb", students: 135, target: 150 },
          { month: "Mar", students: 155, target: 150 },
          { month: "Apr", students: 165, target: 160 },
          { month: "May", students: 178, target: 170 },
          { month: "Jun", students: 185, target: 180 },
        ],
        attendanceRate: [
          { week: "Week 1", rate: 92 },
          { week: "Week 2", rate: 88 },
          { week: "Week 3", rate: 95 },
          { week: "Week 4", rate: 91 },
        ],
        feeCollection: [
          { month: "Jan", collected: 45000, pending: 15000 },
          { month: "Feb", collected: 52000, pending: 12000 },
          { month: "Mar", collected: 58000, pending: 8000 },
          { month: "Apr", collected: 62000, pending: 5000 },
        ],
        classDistribution: [
          { name: "Class X", value: 45 },
          { name: "Class IX", value: 52 },
          { name: "Class VIII", value: 48 },
          { name: "Class VII", value: 40 },
        ],
      }
      setStats(mockData)
    } catch (error) {
      console.error("Failed to fetch analytics:", error)
    } finally {
      setDataLoading(false)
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
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground">School performance metrics and trends</p>
        </div>

        {dataLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : (
          <Tabs defaultValue="growth" className="w-full">
            <TabsList>
              <TabsTrigger value="growth">Growth</TabsTrigger>
              <TabsTrigger value="attendance">Attendance</TabsTrigger>
              <TabsTrigger value="fees">Fees</TabsTrigger>
            </TabsList>

            <TabsContent value="growth" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Student Growth</CardTitle>
                  <CardDescription>Student enrollment trends vs target</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={stats.studentGrowth}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="students" stroke="#3b82f6" strokeWidth={2} />
                      <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Class Distribution</CardTitle>
                  <CardDescription>Student distribution across classes</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <PieChart>
                      <Pie
                        data={stats.classDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {stats.classDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="attendance" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Attendance Rate Trend</CardTitle>
                  <CardDescription>Weekly attendance percentage</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={stats.attendanceRate}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="rate" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="fees" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Fee Collection</CardTitle>
                  <CardDescription>Monthly fee collection and pending amounts</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={stats.feeCollection}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="collected" fill="#10b981" />
                      <Bar dataKey="pending" fill="#f59e0b" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}
