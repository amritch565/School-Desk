import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Attendance from "@/lib/models/attendance"
import { withRole } from "@/lib/middleware/auth"

const POST = withRole(
  "super_admin",
  "admin",
  "teacher",
)(async (req: any) => {
  try {
    await connectDB()
    const { records } = await req.json()

    if (!Array.isArray(records) || records.length === 0) {
      return NextResponse.json({ error: "Invalid records format" }, { status: 400 })
    }

    const created = await Attendance.insertMany(records)
    return NextResponse.json(
      {
        message: `${created.length} attendance records created`,
        count: created.length,
      },
      { status: 201 },
    )
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { POST }
