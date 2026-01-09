import { type NextRequest, NextResponse } from "next/server"
import { verifyRefreshToken, generateTokens } from "@/lib/auth"
import { connectDB } from "@/lib/db"
import User from "@/lib/models/user"

export async function POST(req: NextRequest) {
  try {
    await connectDB()

    const { refreshToken } = await req.json()

    if (!refreshToken) {
      return NextResponse.json({ error: "Refresh token required" }, { status: 400 })
    }

    const payload = verifyRefreshToken(refreshToken)
    if (!payload) {
      return NextResponse.json({ error: "Invalid refresh token" }, { status: 401 })
    }

    const user = await User.findById(payload.userId)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const { accessToken, refreshToken: newRefreshToken } = generateTokens({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    })

    return NextResponse.json({
      accessToken,
      refreshToken: newRefreshToken,
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Refresh failed" }, { status: 500 })
  }
}
