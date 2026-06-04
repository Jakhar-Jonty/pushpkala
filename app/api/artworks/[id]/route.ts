import { type NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/dbConnect"
import Artwork from "@/lib/models/Artwork"
import mongoose from "mongoose"
import { isAuthenticated } from "@/lib/auth"
import { destroyByUrl } from "@/lib/cloudinary"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect()

    let artwork
    const { id } = await params

    // Check if it's an ObjectId or slug
    if (mongoose.Types.ObjectId.isValid(id)) {
      artwork = await Artwork.findById(id).lean()
    } else {
      artwork = await Artwork.findOne({ slug: id }).lean()
    }

    if (!artwork) {
      return NextResponse.json({ error: "Artwork not found" }, { status: 404 })
    }

    return NextResponse.json({
      ...artwork,
      _id: artwork._id.toString(),
    })
  } catch (error) {
    console.error("Error fetching artwork:", error)
    return NextResponse.json({ error: "Failed to fetch artwork" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    await dbConnect()

    const data = await request.json()

    // If title is being updated, regenerate slug
    if (data.title) {
      data.slug = data.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
    }

    // If the image is being replaced, delete the old one from Cloudinary
    if (data.image) {
      const existing = await Artwork.findById(id).select("image").lean()
      const oldImage = (existing as { image?: string } | null)?.image
      if (oldImage && oldImage !== data.image) {
        await destroyByUrl(oldImage)
      }
    }

    const artwork = await Artwork.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean()

    if (!artwork) {
      return NextResponse.json({ error: "Artwork not found" }, { status: 404 })
    }

    return NextResponse.json({
      ...artwork,
      _id: artwork._id.toString(),
    })
  } catch (error) {
    console.error("Error updating artwork:", error)
    return NextResponse.json({ error: "Failed to update artwork" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    await dbConnect()

    const artwork = await Artwork.findByIdAndDelete(id)

    if (!artwork) {
      return NextResponse.json({ error: "Artwork not found" }, { status: 404 })
    }

    // Remove the associated image from Cloudinary
    await destroyByUrl(artwork.image)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting artwork:", error)
    return NextResponse.json({ error: "Failed to delete artwork" }, { status: 500 })
  }
}
