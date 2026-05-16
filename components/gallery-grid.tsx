"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GallerySkeleton } from "@/components/gallery-skeleton"
import { Lightbox, type LightboxImage } from "@/components/lightbox"
import { Eye, SlidersHorizontal, ChevronDown } from "lucide-react"

const categories = ["All", "Oil Painting", "Watercolor", "Sketch", "Acrylic", "Digital"]

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
]

interface Artwork {
  _id?: string
  title: string
  category: string
  image: string
  price: string
  available: boolean
  slug: string
}

interface ApiResponse {
  artworks: Artwork[]
  total: number
  page: number
  totalPages: number
}

export function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sort, setSort] = useState("newest")
  const [availableOnly, setAvailableOnly] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [totalPages, setTotalPages] = useState(1)
  const [error, setError] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const lightboxImages: LightboxImage[] = artworks.map((a) => ({
    src: a.image,
    title: a.title,
    category: a.category,
    price: a.price,
    slug: a.slug,
    available: a.available,
  }))

  const fetchArtworks = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: "9",
        sort,
      })
      if (selectedCategory !== "All") params.append("category", selectedCategory)
      if (availableOnly) params.append("available", "true")

      const response = await fetch(`/api/artworks?${params}`)
      if (!response.ok) throw new Error("Failed to fetch artworks")

      const data: ApiResponse = await response.json()
      setArtworks(data.artworks)
      setTotalPages(data.totalPages)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load artworks")
      setArtworks([])
    } finally {
      setIsLoading(false)
    }
  }, [selectedCategory, currentPage, sort, availableOnly])

  useEffect(() => { fetchArtworks() }, [fetchArtworks])

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  return (
    <div>
      {/* Category pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            disabled={isLoading}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedCategory === category
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Sort & Filter bar */}
      <div className="flex items-center justify-between mb-8 gap-3">
        <button
          onClick={() => setShowFilters((f) => !f)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-all"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {availableOnly && (
            <span className="w-2 h-2 rounded-full bg-primary" />
          )}
          <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showFilters ? "rotate-180" : ""}`} />
        </button>

        {/* Sort selector */}
        <select
          value={sort}
          onChange={(e) => { setSort(e.target.value); setCurrentPage(1) }}
          className="px-4 py-2 rounded-full text-sm font-medium bg-muted/50 text-muted-foreground border-0 outline-none hover:bg-muted cursor-pointer"
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Expandable filters panel */}
      <div className={`overflow-hidden transition-all duration-300 ${showFilters ? "max-h-24 mb-6" : "max-h-0"}`}>
        <div className="flex flex-wrap gap-3 p-4 rounded-2xl bg-muted/20 border border-border/50">
          <label className="inline-flex items-center gap-2.5 cursor-pointer">
            <div
              onClick={() => { setAvailableOnly((v) => !v); setCurrentPage(1) }}
              className={`relative w-10 h-5.5 rounded-full transition-colors cursor-pointer ${availableOnly ? "bg-primary" : "bg-muted"}`}
            >
              <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${availableOnly ? "translate-x-4.5" : ""}`} />
            </div>
            <span className="text-sm font-medium">Available only</span>
          </label>
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <GallerySkeleton />
      ) : error ? (
        <div className="text-center py-16">
          <p className="text-destructive mb-4">{error}</p>
          <Button onClick={fetchArtworks} className="rounded-full">Try Again</Button>
        </div>
      ) : artworks.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-cormorant text-xl italic text-muted-foreground mb-2">No artworks found</p>
          <p className="text-muted-foreground text-sm">Try a different category or filter.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {artworks.map((artwork, index) => (
              <div key={artwork._id || artwork.slug} className="group block">
                <div className="relative overflow-hidden rounded-2xl bg-card border border-border/50 hover-glow">
                  {/* Image — click opens lightbox */}
                  <div
                    className="relative aspect-[4/5] overflow-hidden cursor-pointer"
                    onClick={() => setLightboxIndex(index)}
                  >
                    <Image
                      src={artwork.image || "/placeholder.svg"}
                      alt={artwork.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-black/70 text-foreground text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                        <Eye className="h-4 w-4" />
                        Quick View
                      </div>
                    </div>

                    {/* Sold badge */}
                    {!artwork.available && (
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-foreground/80 text-background backdrop-blur-sm rounded-full px-3 py-1 text-xs">
                          Sold
                        </Badge>
                      </div>
                    )}

                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <Badge variant="outline" className="bg-white/80 dark:bg-black/50 backdrop-blur-sm rounded-full border-white/30 text-xs">
                        {artwork.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Info — click navigates to detail page */}
                  <Link href={`/artwork/${artwork.slug}`} className="block p-4 space-y-1">
                    <h3 className="font-playfair text-lg font-semibold group-hover:text-primary transition-colors line-clamp-1">
                      {artwork.title}
                    </h3>
                    <p className="text-primary font-medium text-sm">{artwork.price}</p>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-16">
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1 || isLoading}
              >
                Previous
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-full text-sm font-medium transition-all ${
                    currentPage === page
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {page}
                </button>
              ))}
              <Button
                variant="outline"
                className="rounded-full"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages || isLoading}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  )
}
