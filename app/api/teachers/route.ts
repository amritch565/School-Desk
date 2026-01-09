import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Teacher from "@/lib/models/teacher"
import User from "@/lib/models/user"
import { withRole } from "@/lib/middleware/auth"

const GET = withRole(
  "super_admin",
  "admin",
  "teacher",
)(async (req: any) => {
  try {
    await connectDB()
    const { page = 1, limit = 20 } = Object.fromEntries(req.nextUrl.searchParams)
    const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)

    const total = await Teacher.countDocuments()
    const teachers = await Teacher.find()
      .populate("userId")
      .populate("subjects")
      .populate("classes")
      .skip(skip)
      .limit(Number.parseInt(limit))
      .sort({ createdAt: -1 })

    return NextResponse.json({
      teachers,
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
    const { name, email, password, employeeId, dateOfJoining, qualifications, subjects, classes } = await req.json()

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: "teacher",
    })

    // Create teacher record
    const teacher = await Teacher.create({
      userId: user._id,
      employeeId,
      dateOfJoining,
      qualifications: qualifications || [],
      subjects: subjects || [],
      classes: classes || [],
    })

    await teacher.populate("userId subjects classes")

    return NextResponse.json(teacher, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { GET, POST }
