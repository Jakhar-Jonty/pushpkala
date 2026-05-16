"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Eye } from "lucide-react"

interface Artwork {
  _id?: string
  title: string
  category: string
  image: string
  price: string
  available: boolean
  slug: string
}

interface Props {
  category: string
  currentSlug: string
}

export function RelatedArtworks({ category, currentSlug }: Props) {
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetch_ = async () => {
      try {
        const params = new URLSearchParams({
          category,
          exclude: currentSlug,
          limit: "4",
        })
        const res = await fetch(`/api/artworks?${params}`)
        if (!res.ok) return
        const data = await res.json()
        setArtworks(data.artworks || [])
      } catch (e) {
        console.error(e)
      } finally {
        setIsLoading(false)
      }
    }
    fetch_()
  }, [category, currentSlug])

  if (!isLoading && artworks.length === 0) return null

  return (
    <section className="mt-20 pt-16 border-t border-border/50">
      <div className="mb-10">
        <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">More to Explore</p>
        <h2 className="font-playfair text-3xl font-bold">You Might Also Like</h2>
        <div className="artistic-divider w-16 mt-4" />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-2xl overflow-hidden bg-muted/30">
              <div className="aspect-square animate-pulse bg-muted/50" />
              <div className="p-3 space-y-2">
                <div className="h-4 rounded-full bg-muted/50 w-3/4 animate-pulse" />
                <div className="h-3 rounded-full bg-muted/50 w-1/3 animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {artworks.map((artwork) => (
            <Link
              key={artwork._id || artwork.slug}
              href={`/artwork/${artwork.slug}`}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-2xl bg-card border border-border/50 hover-glow">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={artwork.image || "/placeholder.svg"}
                    alt={artwork.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-500 flex items-center justify-center">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 dark:bg-black/70 text-foreground text-xs font-medium opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </div>
                  </div>
                  {!artwork.available && (
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-foreground/70 text-background text-[10px] font-medium">
                      Sold
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm group-hover:text-primary transition-colors line-clamp-1">
                    {artwork.title}
                  </h3>
                  <p className="text-primary text-xs font-medium mt-0.5">{artwork.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
