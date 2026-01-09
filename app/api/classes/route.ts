import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Class from "@/lib/models/class"
import { withRole } from "@/lib/middleware/auth"

const GET = withRole(
  "super_admin",
  "admin",
  "teacher",
)(async (req: any) => {
  try {
    await connectDB()
    const { academicYearId } = await req.nextUrl.searchParams
    const query = academicYearId ? { academicYearId } : {}
    const classes = await Class.find(query).populate("academicYearId")
    return NextResponse.json(classes)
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
    const classData = await Class.create(data)
    return NextResponse.json(classData, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { GET, POST }
