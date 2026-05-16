import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import dbConnect from "@/lib/dbConnect"
import Commission from "@/lib/models/Commission"

async function isAuthenticated() {
  const cookieStore = await cookies()
  const token = cookieStore.get("admin_token")
  return token?.value === "authenticated"
}

export async function GET() {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await dbConnect()

    const commissions = await Commission.find({}).sort({ createdAt: -1 }).lean()

    return NextResponse.json(
      commissions.map((commission) => ({
        ...commission,
        _id: commission._id.toString(),
      })),
    )
  } catch (error) {
    console.error("Error fetching commissions:", error)
    return NextResponse.json({ error: "Failed to fetch commissions" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const data = await request.json()

    // Validate required fields
    if (!data.name || !data.email || !data.type || !data.description) {
      return NextResponse.json({ error: "Required fields missing" }, { status: 400 })
    }

    const commission = new Commission({
      clientName: data.name,
      email: data.email,
      phone: data.phone || "",
      type: data.type,
      description: data.description,
      budget: data.budget || "",
      size: data.size || "",
      medium: data.medium || "",
      deadline: data.deadline ? new Date(data.deadline) : undefined,
      status: "pending",
    })

    await commission.save()

    // In production, send notification email to admin
    console.log("New commission request:", commission.toObject())

    return NextResponse.json(
      {
        success: true,
        message: "Commission request submitted successfully!",
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error creating commission:", error)
    return NextResponse.json({ error: "Failed to submit commission request" }, { status: 500 })
  }
}
