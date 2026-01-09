import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Fees from "@/lib/models/fees"
import { withRole } from "@/lib/middleware/auth"

const GET = withRole(
  "super_admin",
  "admin",
  "student",
  "parent",
)(async (req: any) => {
  try {
    await connectDB()
    const { studentId, academicYearId, status, page = 1, limit = 20 } = Object.fromEntries(req.nextUrl.searchParams)

    const query: any = {}
    if (studentId) query.studentId = studentId
    if (academicYearId) query.academicYearId = academicYearId
    if (status) query.status = status

    const skip = (Number.parseInt(page) - 1) * Number.parseInt(limit)
    const total = await Fees.countDocuments(query)
    const fees = await Fees.find(query)
      .populate("studentId")
      .populate("classId")
      .populate("academicYearId")
      .skip(skip)
      .limit(Number.parseInt(limit))
      .sort({ dueDate: 1 })

    return NextResponse.json({
      fees,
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
    const feesData = await req.json()
    const fees = await Fees.create(feesData)
    await fees.populate("studentId classId academicYearId")
    return NextResponse.json(fees, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { GET, POST }
