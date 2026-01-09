"use client"

import { useState, useEffect } from "react"
import { useProtectedRoute } from "@/lib/hooks/use-protected-route"
import { Navbar } from "@/components/layouts/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Loader2, Plus, Edit } from "lucide-react"
import Link from "next/link"

interface Student {
  _id: string
  userId: {
    name: string
    email: string
  }
  admissionNumber: string
  classId: {
    name: string
  }
  section: string
  rollNumber: number
  gender: string
}

export default function StudentListPage() {
  const { user, loading } = useProtectedRoute(["admin", "super_admin"])
  const [students, setStudents] = useState<Student[]>([])
  const [dataLoading, setDataLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    if (!loading && user) {
      fetchStudents()
    }
  }, [loading, user, page])

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("accessToken")
      const response = await fetch(`/api/students?page=${page}&limit=10`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setStudents(data.students)
        setTotal(data.pagination.total)
      }
    } catch (error) {
      console.error("Failed to fetch students:", error)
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
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Students</h1>
            <p className="text-muted-foreground">Manage student records</p>
          </div>
          <Link href="/admin/students/new">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Student
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Student List</CardTitle>
            <CardDescription>Total Students: {total}</CardDescription>
          </CardHeader>
          <CardContent>
            {dataLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Admission Number</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Section</TableHead>
                    <TableHead>Roll Number</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student._id}>
                      <TableCell className="font-medium">{student.admissionNumber}</TableCell>
                      <TableCell>{student.userId.name}</TableCell>
                      <TableCell>{student.userId.email}</TableCell>
                      <TableCell>{student.classId?.name || "N/A"}</TableCell>
                      <TableCell>{student.section}</TableCell>
                      <TableCell>{student.rollNumber}</TableCell>
                      <TableCell className="space-x-2">
                        <Link href={`/admin/students/${student._id}`}>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
