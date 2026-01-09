import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Fees from "@/lib/models/fees"
import { withRole } from "@/lib/middleware/auth"

export async function GET(req: any, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params
    const fees = await Fees.findById(id).populate("studentId classId academicYearId")
    if (!fees) {
      return NextResponse.json({ error: "Fees record not found" }, { status: 404 })
    }
    return NextResponse.json(fees)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

const PUT = withRole(
  "super_admin",
  "admin",
)(async (req: any, { params }: { params: Promise<{ id: string }> }) => {
  try {
    await connectDB()
    const { id } = await params
    const data = await req.json()

    // Update status based on payment
    if (data.paidAmount !== undefined) {
      if (data.paidAmount === 0) {
        data.status = "pending"
      } else if (data.paidAmount >= data.amount) {
        data.status = "paid"
      } else {
        data.status = "partial"
      }
    }

    const fees = await Fees.findByIdAndUpdate(id, data, { new: true }).populate("studentId classId academicYearId")
    if (!fees) {
      return NextResponse.json({ error: "Fees record not found" }, { status: 404 })
    }
    return NextResponse.json(fees)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { PUT }
