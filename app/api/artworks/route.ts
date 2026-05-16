import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"
import dbConnect from "@/lib/dbConnect"
import Artwork from "@/lib/models/Artwork"

async function isAuthenticated() {
  const cookieStore = await cookies()
  const token = cookieStore.get("admin_token")
  return token?.value === "authenticated"
}

export async function GET(request: NextRequest) {
  try {
    await dbConnect()

    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "8")
    const featured = searchParams.get("featured")
    const sortParam = searchParams.get("sort") || "newest"
    const availableOnly = searchParams.get("available") === "true"
    const excludeSlug = searchParams.get("exclude") // for related artworks

    // Build query
    const query: any = {}
    if (category && category !== "All") query.category = category
    if (featured === "true") query.featured = true
    if (availableOnly) query.available = true
    if (excludeSlug) query.slug = { $ne: excludeSlug }

    // Build sort
    const sortMap: Record<string, any> = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
    }
    const sort = sortMap[sortParam] ?? { createdAt: -1 }

    const skip = (page - 1) * limit

    const [artworks, total] = await Promise.all([
      Artwork.find(query).sort(sort).skip(skip).limit(limit).lean(),
      Artwork.countDocuments(query),
    ])

    return NextResponse.json({
      artworks: artworks.map((artwork) => ({
        ...artwork,
        _id: artwork._id.toString(),
      })),
      total,
      page,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error("Error fetching artworks:", error)
    return NextResponse.json({ error: "Failed to fetch artworks" }, { status: 500 })
  }
}


export async function POST(request: NextRequest) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await dbConnect()

    const data = await request.json()

    // Generate slug from title
    const slug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")

    const artwork = new Artwork({
      ...data,
      slug,
    })

    await artwork.save()

    return NextResponse.json(
      {
        ...artwork.toObject(),
        _id: artwork._id.toString(),
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error creating artwork:", error)
    if (error.code === 11000) {
      return NextResponse.json({ error: "Artwork with this title already exists" }, { status: 400 })
    }
    return NextResponse.json({ error: "Failed to create artwork" }, { status: 500 })
  }
}
