import jwt from "jsonwebtoken"
import type { UserRole } from "./models/user"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"
const REFRESH_SECRET = process.env.REFRESH_SECRET || "your-refresh-secret-change-in-production"

export interface TokenPayload {
  userId: string
  email: string
  role: UserRole
}

export function generateTokens(payload: TokenPayload) {
  const accessToken = jwt.sign(payload, JWT_SECRET, {
    expiresIn: "15m",
  })

  const refreshToken = jwt.sign(payload, REFRESH_SECRET, {
    expiresIn: "7d",
  })

  return { accessToken, refreshToken }
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as TokenPayload
    return payload
  } catch (error) {
    return null
  }
}

export function verifyRefreshToken(token: string): TokenPayload | null {
  try {
    const payload = jwt.verify(token, REFRESH_SECRET) as TokenPayload
    return payload
  } catch (error) {
    return null
  }
}
