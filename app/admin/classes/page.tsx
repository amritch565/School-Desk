"use client"

import { useState, useEffect } from "react"
import { useProtectedRoute } from "@/lib/hooks/use-protected-route"
import { Navbar } from "@/components/layouts/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Loader2, Plus, Edit } from "lucide-react"
import Link from "next/link"

interface Class {
  _id: string
  name: string
  classCode: string
  sections: string[]
  totalStrength: number
  academicYearId: { year: string }
}

export default function ClassListPage() {
  const { user, loading } = useProtectedRoute(["admin", "super_admin"])
  const [classes, setClasses] = useState<Class[]>([])
  const [dataLoading, setDataLoading] = useState(true)

  useEffect(() => {
    if (!loading && user) {
      fetchClasses()
    }
  }, [loading, user])

  const fetchClasses = async () => {
    try {
      const token = localStorage.getItem("accessToken")
      const response = await fetch("/api/classes", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setClasses(data)
      }
    } catch (error) {
      console.error("Failed to fetch classes:", error)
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
            <h1 className="text-3xl font-bold">Classes</h1>
            <p className="text-muted-foreground">Manage school classes and sections</p>
          </div>
          <Link href="/admin/classes/new">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Class
            </Button>
          </Link>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Class List</CardTitle>
            <CardDescription>Total Classes: {classes.length}</CardDescription>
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
                    <TableHead>Class Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Sections</TableHead>
                    <TableHead>Strength</TableHead>
                    <TableHead>Academic Year</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {classes.map((cls) => (
                    <TableRow key={cls._id}>
                      <TableCell className="font-medium">{cls.classCode}</TableCell>
                      <TableCell>{cls.name}</TableCell>
                      <TableCell>{cls.sections.join(", ")}</TableCell>
                      <TableCell>{cls.totalStrength || 0}</TableCell>
                      <TableCell>{cls.academicYearId?.year || "N/A"}</TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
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
