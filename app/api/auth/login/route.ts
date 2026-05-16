import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import bcrypt from "bcryptjs"
import dbConnect from "@/lib/dbConnect"
import Admin from "@/lib/models/Admin"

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
      const cookieStore = await cookies()

      // Set secure HTTP-only cookie
      cookieStore.set("admin_token", "authenticated", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      })

      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  } catch (error) {
    console.error("Login Error:", error)
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
