import { notFound } from "next/navigation"
import { ArtworkDetail } from "@/components/artwork-detail"
import { RelatedArtworks } from "@/components/related-artworks"
import type { Metadata } from "next"
import dbConnect from "@/lib/dbConnect"
import Artwork from "@/lib/models/Artwork"
import mongoose from "mongoose"

const BASE_URL = "https://pushpkala.vercel.app"

async function getArtwork(slugOrId: string) {
  try {
    await dbConnect()
    let artwork
    if (mongoose.Types.ObjectId.isValid(slugOrId)) {
      artwork = await Artwork.findById(slugOrId).lean()
    } else {
      artwork = await Artwork.findOne({ slug: slugOrId }).lean()
    }
    if (!artwork) return null
    // @ts-ignore
    return { ...artwork, _id: artwork._id.toString() }
  } catch (error) {
    console.error("Error fetching artwork:", error)
    return null
  }
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const artwork = await getArtwork(slug)

  if (!artwork) return { title: "Artwork Not Found - PushpKala.art" }

  return {
    title: `${artwork.title} - PushpKala.art`,
    description: artwork.description,
    openGraph: {
      title: `${artwork.title} by Pushpa | PushpKala.art`,
      description: artwork.description,
      images: [{ url: artwork.image, width: 1200, height: 800, alt: artwork.title }],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: artwork.title,
      description: artwork.description,
      images: [artwork.image],
    },
  }
}

export default async function ArtworkPage({ params }: Props) {
  const { slug } = await params
  const artwork = await getArtwork(slug)

  if (!artwork) notFound()

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: artwork.title,
    description: artwork.description,
    image: artwork.image,
    url: `${BASE_URL}/artwork/${artwork.slug}`,
    dateCreated: artwork.year,
    artMedium: artwork.medium,
    artworkSurface: "Canvas",
    width: artwork.dimensions,
    height: artwork.dimensions,
    creator: {
      "@type": "Person",
      name: "Pushpa",
      url: BASE_URL,
    },
    offers: artwork.available
      ? {
          "@type": "Offer",
          price: artwork.price.replace(/[^0-9.]/g, ""),
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          seller: { "@type": "Person", name: "Pushpa" },
        }
      : {
          "@type": "Offer",
          availability: "https://schema.org/SoldOut",
        },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* @ts-ignore */}
      <ArtworkDetail artwork={artwork} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* @ts-ignore */}
        <RelatedArtworks category={artwork.category} currentSlug={artwork.slug} />
      </div>
    </>
  )
}
