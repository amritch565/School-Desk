import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Notice from "@/lib/models/notice"
import { withRole, type AuthenticatedRequest } from "@/lib/middleware/auth"

const GET = withRole(
  "super_admin",
  "admin",
  "teacher",
  "student",
  "parent",
)(async (req: AuthenticatedRequest) => {
  try {
    await connectDB()
    const { page = 1, limit = 20 } = Object.fromEntries(req.nextUrl.searchParams)

    const skip = (Number.parseInt(page as string) - 1) * Number.parseInt(limit as string)

    // Get notices visible to user role
    const query = {
      isPublished: true,
      visibility: req.user?.role,
    }

    const total = await Notice.countDocuments(query)
    const notices = await Notice.find(query)
      .populate("createdBy", "name email")
      .skip(skip)
      .limit(Number.parseInt(limit as string))
      .sort({ createdAt: -1 })

    return NextResponse.json({
      notices,
      pagination: {
        total,
        page: Number.parseInt(page as string),
        limit: Number.parseInt(limit as string),
        pages: Math.ceil(total / Number.parseInt(limit as string)),
      },
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

const POST = withRole(
  "super_admin",
  "admin",
)(async (req: AuthenticatedRequest) => {
  try {
    await connectDB()
    const data = await req.json()
    const notice = await Notice.create({
      ...data,
      createdBy: req.user?.userId,
    })
    await notice.populate("createdBy", "name email")
    return NextResponse.json(notice, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { GET, POST }
