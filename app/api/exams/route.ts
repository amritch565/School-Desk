import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Exam from "@/lib/models/exam"
import { withRole } from "@/lib/middleware/auth"

const GET = withRole(
  "super_admin",
  "admin",
  "teacher",
  "student",
)(async (req: any) => {
  try {
    await connectDB()
    const { classId, academicYearId } = Object.fromEntries(req.nextUrl.searchParams)

    const query: any = {}
    if (classId) query.classId = classId
    if (academicYearId) query.academicYearId = academicYearId

    const exams = await Exam.find(query)
      .populate("classId")
      .populate("academicYearId")
      .populate("subjects")
      .sort({ startDate: -1 })

    return NextResponse.json(exams)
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
    const exam = await Exam.create(data)
    await exam.populate("classId academicYearId subjects")
    return NextResponse.json(exam, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { GET, POST }
