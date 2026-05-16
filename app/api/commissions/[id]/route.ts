import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

// Mock database - replace with actual database
const commissions = [
  {
    id: 1,
    clientName: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+91 98765 43210",
    type: "Portrait",
    description: "Family portrait with 4 members, oil painting style",
    budget: "₹25,000",
    deadline: "2024-02-15",
    status: "pending",
    createdAt: "2024-01-10",
  },
]

async function isAuthenticated() {
  const cookieStore = await cookies()
  const token = cookieStore.get("admin_token")
  return token?.value === "authenticated"
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const data = await request.json()
    const commissionIndex = commissions.findIndex((c) => c.id === Number.parseInt(id))

    if (commissionIndex === -1) {
      return NextResponse.json({ error: "Commission not found" }, { status: 404 })
    }

    commissions[commissionIndex] = { ...commissions[commissionIndex], ...data }
    return NextResponse.json(commissions[commissionIndex])
  } catch (error) {
    return NextResponse.json({ error: "Failed to update commission" }, { status: 500 })
  }
}
