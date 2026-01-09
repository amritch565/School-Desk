import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Student from "@/lib/models/student"
import { withRole } from "@/lib/middleware/auth"

export async function GET(req: any, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params
    const student = await Student.findById(id).populate("userId classId parentUserId")
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }
    return NextResponse.json(student)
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
    const student = await Student.findByIdAndUpdate(id, data, { new: true }).populate("userId classId parentUserId")
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }
    return NextResponse.json(student)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

const DELETE = withRole(
  "super_admin",
  "admin",
)(async (req: any, { params }: { params: Promise<{ id: string }> }) => {
  try {
    await connectDB()
    const { id } = await params
    const student = await Student.findByIdAndDelete(id)
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }
    return NextResponse.json({ message: "Student deleted" })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { PUT, DELETE }
