import dbConnect from "./dbConnect"
import SiteSettings from "./models/SiteSettings"

export async function getSiteSettings() {
  try {
    await dbConnect()
    let settings = await SiteSettings.findOne().lean()
    
    if (!settings) {
      const defaultSettings = new SiteSettings({})
      await defaultSettings.save()
      settings = defaultSettings.toObject()
    }
    
    // Convert ObjectId to string for Server Components
    if (settings && settings._id) {
      settings._id = settings._id.toString()
    }
    
    return settings
  } catch (error) {
    console.error("Error fetching site settings:", error)
    return null
  }
}
