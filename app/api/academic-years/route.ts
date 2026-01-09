import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import AcademicYear from "@/lib/models/academic-year"
import { withRole } from "@/lib/middleware/auth"

const GET = withRole(
  "super_admin",
  "admin",
)(async (req: any) => {
  try {
    await connectDB()
    const academicYears = await AcademicYear.find().sort({ year: -1 })
    return NextResponse.json(academicYears)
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
    const academicYear = await AcademicYear.create(data)
    return NextResponse.json(academicYear, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { GET, POST }
