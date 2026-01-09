import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Subject from "@/lib/models/subject"
import { withRole } from "@/lib/middleware/auth"

const GET = withRole(
  "super_admin",
  "admin",
  "teacher",
)(async (req: any) => {
  try {
    await connectDB()
    const { classId } = req.nextUrl.searchParams
    const query = classId ? { classId } : {}
    const subjects = await Subject.find(query).populate("classId")
    return NextResponse.json(subjects)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

const POST = withRole(
  "super_admin",
  "admin",
)(async (req: any) => {
  try {
    await connectDB()
    const data = await req.json()
    const subject = await Subject.create(data)
    return NextResponse.json(subject, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { GET, POST }
