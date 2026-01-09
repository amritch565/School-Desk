import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import User from "@/lib/models/user"
import { withAuth } from "@/lib/middleware/auth"

const handler = withAuth(async (req: any) => {
  try {
    await connectDB()

    const user = await User.findById(req.user.userId).select("-password")
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json(user)
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Server error" }, { status: 500 })
  }
})

export { handler as GET }
