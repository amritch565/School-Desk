import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import School from "@/lib/models/school"
import { withRole } from "@/lib/middleware/auth"

const handler = withRole(
  "super_admin",
  "admin",
)(async (req: any) => {
  try {
    await connectDB()

    if (req.method === "GET") {
      const schools = await School.find()
      return NextResponse.json(schools)
    }

    if (req.method === "POST") {
      const data = await req.json()
      const school = await School.create(data)
      return NextResponse.json(school, { status: 201 })
    }

    return NextResponse.json({ error: "Method not allowed" }, { status: 405 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Server error" }, { status: 500 })
  }
})

export { handler as GET, handler as POST }
