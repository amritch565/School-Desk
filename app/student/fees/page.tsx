"use client"

import { useState, useEffect } from "react"
import { useProtectedRoute } from "@/lib/hooks/use-protected-route"
import { Navbar } from "@/components/layouts/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Loader2 } from "lucide-react"

interface FeesRecord {
  _id: string
  feeType: string
  amount: number
  paidAmount: number
  status: "pending" | "paid" | "partial"
  dueDate: string
  paidDate?: string
}

export default function StudentFeesPage() {
  const { user, loading } = useProtectedRoute(["student", "parent"])
  const [fees, setFees] = useState<FeesRecord[]>([])
  const [dataLoading, setDataLoading] = useState(true)
  const [totalDue, setTotalDue] = useState(0)

  useEffect(() => {
    if (!loading && user) {
      fetchFees()
    }
  }, [loading, user])

  const fetchFees = async () => {
    try {
      const token = localStorage.getItem("accessToken")
      const response = await fetch("/api/fees?limit=100", {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        const data = await response.json()
        setFees(data.fees)
        const due = data.fees
          .filter((f: FeesRecord) => f.status !== "paid")
          .reduce((sum: number, f: FeesRecord) => sum + (f.amount - f.paidAmount), 0)
        setTotalDue(due)
      }
    } catch (error) {
      console.error("Failed to fetch fees:", error)
    } finally {
      setDataLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800"
      case "partial":
        return "bg-yellow-100 text-yellow-800"
      case "pending":
        return "bg-red-100 text-red-800"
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
          <h1 className="text-3xl font-bold">My Fees</h1>
          <p className="text-muted-foreground">Track your fee payments and due dates</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Due</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">₹{totalDue.toFixed(2)}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Paid Fees</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                ₹
                {fees
                  .filter((f) => f.status === "paid")
                  .reduce((sum, f) => sum + f.paidAmount, 0)
                  .toFixed(2)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Fees</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{fees.reduce((sum, f) => sum + f.amount, 0).toFixed(2)}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Fee Details</CardTitle>
            <CardDescription>Your fee payment records and schedule</CardDescription>
          </CardHeader>
          <CardContent>
            {dataLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin" />
              </div>
            ) : fees.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No fees records</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fee Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Paid</TableHead>
                    <TableHead>Due</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fees.map((fee) => (
                    <TableRow key={fee._id}>
                      <TableCell>{fee.feeType}</TableCell>
                      <TableCell>₹{fee.amount.toFixed(2)}</TableCell>
                      <TableCell>₹{fee.paidAmount.toFixed(2)}</TableCell>
                      <TableCell>₹{(fee.amount - fee.paidAmount).toFixed(2)}</TableCell>
                      <TableCell>{new Date(fee.dueDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded text-sm font-medium ${getStatusColor(fee.status)}`}>
                          {fee.status.charAt(0).toUpperCase() + fee.status.slice(1)}
                        </span>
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
