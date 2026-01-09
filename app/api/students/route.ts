import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Student from "@/lib/models/student"
import User from "@/lib/models/user"
import { withRole } from "@/lib/middleware/auth"

const GET = withRole(
  "super_admin",
  "admin",
  "teacher",
  "parent",
)(async (req: any) => {
  try {
    await connectDB()
    const { classId, page = 1, limit = 20 } = Object.fromEntries(req.nextUrl.searchParams)
    const query = classId ? { classId } : {}
    const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)

    const total = await Student.countDocuments(query)
    const students = await Student.find(query)
      .populate("userId")
      .populate("classId")
      .populate("parentUserId")
      .skip(skip)
      .limit(Number.parseInt(limit))
      .sort({ createdAt: -1 })

    return NextResponse.json({
      students,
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
)(async (req: any) => {
  try {
    await connectDB()
    const {
      name,
      email,
      password,
      admissionNumber,
      dateOfBirth,
      gender,
      fatherName,
      motherName,
      classId,
      section,
      rollNumber,
      bloodGroup,
      previousSchool,
    } = await req.json()

    // Create user first
    const user = await User.create({
      name,
      email,
      password,
      role: "student",
    })

    // Create student record
    const student = await Student.create({
      userId: user._id,
      admissionNumber,
      dateOfBirth,
      gender,
      fatherName,
      motherName,
      classId,
      section,
      rollNumber,
      bloodGroup,
      previousSchool,
    })

    await student.populate("userId classId")

    return NextResponse.json(student, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { GET, POST }
