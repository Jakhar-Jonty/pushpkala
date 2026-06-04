import crypto from "crypto"
import { cookies } from "next/headers"

const SECRET =
  process.env.AUTH_SECRET ||
  process.env.CLOUDINARY_API_SECRET ||
  "dev-insecure-secret-change-me"

const COOKIE_NAME = "admin_token"
const DEFAULT_MAX_AGE = 60 * 60 * 24 * 7 // 7 days

export interface TokenPayload {
  sub: string
  email: string
  exp: number
}

// Create a signed HMAC token: base64url(payload).base64url(sig)
export function createToken(
  payload: { sub: string; email: string },
  maxAgeSec = DEFAULT_MAX_AGE
): string {
  const body: TokenPayload = { ...payload, exp: Date.now() + maxAgeSec * 1000 }
  const data = Buffer.from(JSON.stringify(body)).toString("base64url")
  const sig = crypto.createHmac("sha256", SECRET).update(data).digest("base64url")
  return `${data}.${sig}`
}

// Verify signature + expiry. Returns payload or null.
export function verifyToken(token?: string | null): TokenPayload | null {
  if (!token) return null
  const [data, sig] = token.split(".")
  if (!data || !sig) return null

  const expected = crypto.createHmac("sha256", SECRET).update(data).digest("base64url")
  const a = Buffer.from(sig)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null

  try {
    const body = JSON.parse(Buffer.from(data, "base64url").toString()) as TokenPayload
    if (!body.exp || Date.now() > body.exp) return null
    return body
  } catch {
    return null
  }
}

// Auth check for route handlers — reads the admin_token cookie.
export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies()
  return verifyToken(store.get(COOKIE_NAME)?.value) !== null
}

export const ADMIN_COOKIE = COOKIE_NAME
export const ADMIN_COOKIE_MAX_AGE = DEFAULT_MAX_AGE
