import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Marks from "@/lib/models/marks"
import { withRole } from "@/lib/middleware/auth"

const GET = withRole(
  "super_admin",
  "admin",
  "teacher",
  "student",
  "parent",
)(async (req: any) => {
  try {
    await connectDB()
    const { studentId, examId, subjectId, page = 1, limit = 20 } = Object.fromEntries(req.nextUrl.searchParams)

    const query: any = {}
    if (studentId) query.studentId = studentId
    if (examId) query.examId = examId
    if (subjectId) query.subjectId = subjectId

    const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)
    const total = await Marks.countDocuments(query)
    const marks = await Marks.find(query)
      .populate("studentId")
      .populate("examId")
      .populate("subjectId")
      .skip(skip)
      .limit(Number.parseInt(limit))
      .sort({ createdAt: -1 })

    return NextResponse.json({
      marks,
      pagination: {
        total,
        page: Number.parseInt(page),
        limit: Number.parseInt(limit),
        pages: Math.ceil(total / Number.parseInt(limit)),
      },
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

const POST = withRole(
  "super_admin",
  "admin",
  "teacher",
)(async (req: any) => {
  try {
    await connectDB()
    const marksData = await req.json()

    // Calculate grade based on marks
    const marksPercentage = (marksData.marksObtained / marksData.totalMarks) * 100
    let grade = "F"
    if (marksPercentage >= 90) grade = "A"
    else if (marksPercentage >= 80) grade = "B"
    else if (marksPercentage >= 70) grade = "C"
    else if (marksPercentage >= 60) grade = "D"
    else if (marksPercentage >= 40) grade = "E"

    const marks = await Marks.create({
      ...marksData,
      grade,
    })

    await marks.populate("studentId examId subjectId")
    return NextResponse.json(marks, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { GET, POST }
