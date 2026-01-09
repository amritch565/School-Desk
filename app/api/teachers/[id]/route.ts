import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Teacher from "@/lib/models/teacher"
import { withRole } from "@/lib/middleware/auth"

export async function GET(req: any, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params
    const teacher = await Teacher.findById(id).populate("userId subjects classes")
    if (!teacher) {
      return NextResponse.json({ error: "Teacher not found" }, { status: 404 })
    }
    return NextResponse.json(teacher)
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
    const teacher = await Teacher.findByIdAndUpdate(id, data, { new: true }).populate("userId subjects classes")
    if (!teacher) {
      return NextResponse.json({ error: "Teacher not found" }, { status: 404 })
    }
    return NextResponse.json(teacher)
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
    const teacher = await Teacher.findByIdAndDelete(id)
    if (!teacher) {
      return NextResponse.json({ error: "Teacher not found" }, { status: 404 })
    }
    return NextResponse.json({ message: "Teacher deleted" })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { PUT, DELETE }
