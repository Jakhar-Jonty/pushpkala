import type { MetadataRoute } from "next"
import dbConnect from "@/lib/dbConnect"
import Artwork from "@/lib/models/Artwork"

const BASE_URL = "https://pushpkala.vercel.app"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/gallery`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/commission`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ]

  // Dynamic artwork pages
  let artworkPages: MetadataRoute.Sitemap = []
  try {
    await dbConnect()
    const artworks = await Artwork.find({}, { slug: 1, updatedAt: 1 }).lean()
    artworkPages = artworks.map((artwork) => ({
      url: `${BASE_URL}/artwork/${artwork.slug}`,
      lastModified: artwork.updatedAt ?? new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
  } catch (error) {
    console.error("Sitemap: failed to fetch artworks", error)
  }

  return [...staticPages, ...artworkPages]
}
