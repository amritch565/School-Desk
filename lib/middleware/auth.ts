import { type NextRequest, NextResponse } from "next/server"
import { verifyToken } from "../auth"

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    userId: string
    email: string
    role: string
  }
}

export function withAuth(handler: (req: AuthenticatedRequest) => Promise<Response>) {
  return async (req: NextRequest) => {
    const token = req.headers.get("authorization")?.replace("Bearer ", "")

    if (!token) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 })
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const authReq = req as AuthenticatedRequest
    authReq.user = {
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
    }

    return handler(authReq)
  }
}

export function withRole(...roles: string[]) {
  return (handler: (req: AuthenticatedRequest) => Promise<Response>) => {
    return async (req: AuthenticatedRequest) => {
      const token = req.headers.get("authorization")?.replace("Bearer ", "")

      if (!token) {
        return NextResponse.json({ error: "No token provided" }, { status: 401 })
      }

      const payload = verifyToken(token)
      if (!payload || !roles.includes(payload.role)) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 })
      }

      const authReq = req as AuthenticatedRequest
      authReq.user = {
        userId: payload.userId,
        email: payload.email,
        role: payload.role,
      }

      return handler(authReq)
    }
  }
}
