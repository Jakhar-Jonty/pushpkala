import { type NextRequest, NextResponse } from "next/server"
import dbConnect from "@/lib/dbConnect"
import SiteSettings from "@/lib/models/SiteSettings"
import { isAuthenticated } from "@/lib/auth"
import { destroyByUrl } from "@/lib/cloudinary"

// GET /api/settings - Fetch the current settings, create defaults if none exist
export async function GET() {
  try {
    await dbConnect()
    let settings = await SiteSettings.findOne().lean()
    
    // If no settings exist yet, create default settings
    if (!settings) {
      const defaultSettings = new SiteSettings({})
      await defaultSettings.save()
      settings = defaultSettings.toObject()
    }
    
    return NextResponse.json(settings)
  } catch (error) {
    console.error("Error fetching settings:", error)
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 })
  }
}

// PATCH /api/settings - Update the settings (requires auth)
export async function PATCH(request: NextRequest) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    await dbConnect()
    const updates = await request.json()

    // Find the single settings document or create it
    let settings = await SiteSettings.findOne()

    if (!settings) {
      settings = new SiteSettings(updates)
    } else {
      // Delete old Cloudinary images that are being replaced (avoid orphans)
      for (const field of ["artistPhotoHome", "artistPhotoAbout"] as const) {
        const oldUrl = settings.get(field)
        const newUrl = updates[field]
        if (oldUrl && newUrl && oldUrl !== newUrl) {
          await destroyByUrl(oldUrl)
        }
      }
      // Update fields
      Object.assign(settings, updates)
    }

    await settings.save()

    return NextResponse.json({ success: true, settings })
  } catch (error) {
    console.error("Error updating settings:", error)
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 })
  }
}
