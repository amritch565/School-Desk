"use client"

import { useState, useEffect } from "react"
import { useProtectedRoute } from "@/lib/hooks/use-protected-route"
import { Navbar } from "@/components/layouts/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Loader2 } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface MarksRecord {
  _id: string
  examId: { name: string }
  subjectId: { name: string }
  marksObtained: number
  totalMarks: number
  grade: string
}

export default function StudentResultsPage() {
  const { user, loading } = useProtectedRoute(["student"])
  const [marks, setMarks] = useState<MarksRecord[]>([])
  const [dataLoading, setDataLoading] = useState(true)

  useEffect(() => {
    if (!loading && user) {
      fetchMarks()
    }
  }, [loading, user])

  const fetchMarks = async () => {
    try {
      const token = localStorage.getItem("accessToken")
      // Note: In production, get actual student ID from user context
      const response = await fetch("/api/marks?limit=100", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setMarks(data.marks)
      }
    } catch (error) {
      console.error("Failed to fetch marks:", error)
    } finally {
      setDataLoading(false)
    }
  }

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A":
        return "bg-green-100 text-green-800"
      case "B":
        return "bg-blue-100 text-blue-800"
      case "C":
        return "bg-yellow-100 text-yellow-800"
      case "D":
        return "bg-orange-100 text-orange-800"
      case "E":
        return "bg-red-100 text-red-800"
      case "F":
        return "bg-red-200 text-red-900"
      default:
        return "bg-gray-100 text-gray-800"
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
          <h1 className="text-3xl font-bold">My Results</h1>
          <p className="text-muted-foreground">View your exam results and grades</p>
        </div>

        <Tabs defaultValue="marks" className="w-full">
          <TabsList>
            <TabsTrigger value="marks">Marks</TabsTrigger>
            <TabsTrigger value="summary">Summary</TabsTrigger>
          </TabsList>

          <TabsContent value="marks">
            <Card>
              <CardHeader>
                <CardTitle>Exam Marks</CardTitle>
                <CardDescription>Your marks and grades in all exams</CardDescription>
              </CardHeader>
              <CardContent>
                {dataLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin" />
                  </div>
                ) : marks.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">No exam results yet</div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Exam</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Marks Obtained</TableHead>
                        <TableHead>Total Marks</TableHead>
                        <TableHead>Percentage</TableHead>
                        <TableHead>Grade</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {marks.map((mark) => {
                        const percentage = ((mark.marksObtained / mark.totalMarks) * 100).toFixed(2)
                        return (
                          <TableRow key={mark._id}>
                            <TableCell>{mark.examId.name}</TableCell>
                            <TableCell>{mark.subjectId.name}</TableCell>
                            <TableCell>{mark.marksObtained}</TableCell>
                            <TableCell>{mark.totalMarks}</TableCell>
                            <TableCell>{percentage}%</TableCell>
                            <TableCell>
                              <span className={`px-2 py-1 rounded font-semibold ${getGradeColor(mark.grade)}`}>
                                {mark.grade}
                              </span>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="summary">
            <Card>
              <CardHeader>
                <CardTitle>Performance Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {marks.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="text-sm text-muted-foreground">Average Marks</p>
                        <p className="text-2xl font-bold">
                          {(marks.reduce((sum, m) => sum + m.marksObtained, 0) / marks.length).toFixed(2)}
                        </p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg">
                        <p className="text-sm text-muted-foreground">Average Grade</p>
                        <p className="text-2xl font-bold">{marks.length > 0 ? marks[0].grade : "N/A"}</p>
                      </div>
                      <div className="p-4 bg-purple-50 rounded-lg">
                        <p className="text-sm text-muted-foreground">Total Exams</p>
                        <p className="text-2xl font-bold">{marks.length}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
