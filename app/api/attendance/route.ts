import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Attendance from "@/lib/models/attendance"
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
    const { classId, studentId, fromDate, toDate, page = 1, limit = 20 } = Object.fromEntries(req.nextUrl.searchParams)

    const query: any = {}
    if (classId) query.classId = classId
    if (studentId) query.studentId = studentId
    if (fromDate || toDate) {
      query.date = {}
      if (fromDate) query.date.$gte = new Date(fromDate)
      if (toDate) query.date.$lte = new Date(toDate)
    }

    const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)
    const total = await Attendance.countDocuments(query)
    const records = await Attendance.find(query)
      .populate("studentId")
      .populate("classId")
      .populate("remarkedBy")
      .skip(skip)
      .limit(Number.parseInt(limit))
      .sort({ date: -1 })

    return NextResponse.json({
      records,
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
    const attendanceData = await req.json()
    const attendance = await Attendance.create(attendanceData)
    await attendance.populate("studentId classId remarkedBy")
    return NextResponse.json(attendance, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { GET, POST }
