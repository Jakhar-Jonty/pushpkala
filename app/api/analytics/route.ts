import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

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

    // Mock analytics data - replace with actual analytics service
    const analyticsData = {
      totalViews: 2847,
      whatsappClicks: 156,
      emailInquiries: 43,
      popularArtworks: [
        { title: "Sunset Forest", views: 342, whatsappClicks: 28 },
        { title: "Dancing Petals", views: 298, whatsappClicks: 22 },
        { title: "Ocean Whispers", views: 267, whatsappClicks: 19 },
      ],
      recentActivity: [
        { action: "Artwork viewed", item: "Mountain Serenity", time: "2 hours ago" },
        { action: "WhatsApp inquiry", item: "Sunset Forest", time: "4 hours ago" },
        { action: "Email sent", item: "Commission request", time: "6 hours ago" },
        { action: "Artwork viewed", item: "Dancing Petals", time: "8 hours ago" },
      ],
    }

    return NextResponse.json(analyticsData)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { event, properties } = await request.json()

    // Store analytics event - in production, use a proper analytics service
    console.log("Analytics event:", { event, properties, timestamp: new Date().toISOString() })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to track event" }, { status: 500 })
  }
}
