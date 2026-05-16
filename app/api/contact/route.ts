import { type NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/dbConnect"
import Contact from "@/lib/models/Contact"

export async function GET(request: NextRequest) {
  try {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status") // "new" | "read" | "replied" | null = all
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "20")
    const skip = (page - 1) * limit

    const query = status && status !== "all" ? { status } : {}

    const [messages, total, newCount] = await Promise.all([
      Contact.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Contact.countDocuments(query),
      Contact.countDocuments({ status: "new" }),
    ])

    return NextResponse.json({
      messages,
      total,
      newCount,
      page,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error("Error fetching contacts:", error)
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const { firstName, lastName, email, subject, message } = await request.json()

    // Validate required fields
    if (!firstName || !lastName || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    const contact = new Contact({
      firstName,
      lastName,
      email,
      subject,
      message,
      status: "new",
    })

    await contact.save()

    return NextResponse.json({
      success: true,
      message: "Thank you for your message. I'll get back to you within 24 hours.",
    })
  } catch (error) {
    console.error("Error saving contact:", error)
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 })
  }
}
