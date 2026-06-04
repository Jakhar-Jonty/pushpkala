import { v2 as cloudinary } from "cloudinary"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export { cloudinary }

// Extract the Cloudinary public_id from a secure_url.
// e.g. https://res.cloudinary.com/<cloud>/image/upload/v123/pushpkala-artworks/artwork-x.jpg
//   -> pushpkala-artworks/artwork-x
export function publicIdFromUrl(url?: string | null): string | null {
  if (!url || !url.includes("res.cloudinary.com")) return null
  try {
    const { pathname } = new URL(url)
    const parts = pathname.split("/upload/")
    if (parts.length < 2) return null
    let rest = parts[1]
    // Drop leading version segment (v123456/)
    rest = rest.replace(/^v\d+\//, "")
    // Drop file extension
    rest = rest.replace(/\.[^/.]+$/, "")
    return rest || null
  } catch {
    return null
  }
}

// Best-effort delete; never throws so it can't break the main request.
export async function destroyByUrl(url?: string | null): Promise<void> {
  const publicId = publicIdFromUrl(url)
  if (!publicId) return
  try {
    await cloudinary.uploader.destroy(publicId)
  } catch (error) {
    console.error("Cloudinary destroy failed for", publicId, error)
  }
}
