import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import bcrypt from "bcryptjs"
import dbConnect from "@/lib/dbConnect"
import Admin from "@/lib/models/Admin"
import { createToken, ADMIN_COOKIE, ADMIN_COOKIE_MAX_AGE } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    await dbConnect()

    const admin = await Admin.findOne({ email })

    if (!admin) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const isMatch = await bcrypt.compare(password, admin.password)

    if (isMatch) {
      const token = createToken({ sub: admin._id.toString(), email: admin.email })
      const cookieStore = await cookies()

      // Set secure HTTP-only signed token cookie
      cookieStore.set(ADMIN_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: ADMIN_COOKIE_MAX_AGE,
      })

      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  } catch (error) {
    console.error("Login Error:", error)
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
