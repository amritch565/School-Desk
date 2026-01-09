import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Exam from "@/lib/models/exam"
import { withRole } from "@/lib/middleware/auth"

export async function GET(req: any, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params
    const exam = await Exam.findById(id).populate("classId academicYearId subjects")
    if (!exam) {
      return NextResponse.json({ error: "Exam not found" }, { status: 404 })
    }
    return NextResponse.json(exam)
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
    const exam = await Exam.findByIdAndUpdate(id, data, { new: true }).populate("classId academicYearId subjects")
    if (!exam) {
      return NextResponse.json({ error: "Exam not found" }, { status: 404 })
    }
    return NextResponse.json(exam)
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
    const exam = await Exam.findByIdAndDelete(id)
    if (!exam) {
      return NextResponse.json({ error: "Exam not found" }, { status: 404 })
    }
    return NextResponse.json({ message: "Exam deleted" })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { PUT, DELETE }
