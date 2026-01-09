import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import Notice from "@/lib/models/notice"
import { withRole } from "@/lib/middleware/auth"

export async function GET(req: any, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectDB()
    const { id } = await params
    const notice = await Notice.findById(id).populate("createdBy", "name email")
    if (!notice) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 })
    }
    return NextResponse.json(notice)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

const PUT = withRole(
  "super_admin",
  "admin",
)(async (req: any, { params }: { params: Promise<{ id: string }> }) => {
  try {
    await connectDB()
    const { id } = await params
    const data = await req.json()
    const notice = await Notice.findByIdAndUpdate(id, data, { new: true }).populate("createdBy", "name email")
    if (!notice) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 })
    }
    return NextResponse.json(notice)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

const DELETE = withRole(
  "super_admin",
  "admin",
)(async (req: any, { params }: { params: Promise<{ id: string }> }) => {
  try {
    await connectDB()
    const { id } = await params
    const notice = await Notice.findByIdAndDelete(id)
    if (!notice) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 })
    }
    return NextResponse.json({ message: "Notice deleted" })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
})

export { PUT, DELETE }
