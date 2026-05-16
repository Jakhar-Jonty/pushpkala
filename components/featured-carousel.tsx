"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Eye } from "lucide-react"

interface Artwork {
  _id?: string
  id?: string | number
  title: string
  category: string
  image: string
  slug: string
}

export function FeaturedCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [featuredArtworks, setFeaturedArtworks] = useState<Artwork[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedArtworks = async () => {
      try {
        const response = await fetch("/api/artworks?limit=5")
        if (response.ok) {
          const data = await response.json()
          setFeaturedArtworks(data.artworks)
        }
      } catch (error) {
        console.error("Failed to fetch featured artworks:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchFeaturedArtworks()
  }, [])

  useEffect(() => {
    if (featuredArtworks.length === 0) return

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex === featuredArtworks.length - 1 ? 0 : prevIndex + 1))
    }, 5000)

    return () => clearInterval(timer)
  }, [featuredArtworks.length])

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? featuredArtworks.length - 1 : currentIndex - 1)
  }

  const goToNext = () => {
    setCurrentIndex(currentIndex === featuredArtworks.length - 1 ? 0 : currentIndex + 1)
  }

  if (isLoading) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold mb-4">Featured Artworks</h2>
          <p className="text-muted-foreground text-lg">Discover the latest creations from Pushpa&apos;s artistic journey</p>
        </div>
        <div className="bg-muted/30 rounded-3xl h-96 md:h-[500px] animate-pulse" />
      </section>
    )
  }

  if (featuredArtworks.length === 0) {
    return null
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Portfolio</p>
        <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4">Featured Artworks</h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Discover the latest creations from Pushpa&apos;s artistic journey
        </p>
      </div>

      <div className="relative">
        <div className="overflow-hidden rounded-3xl shadow-xl shadow-primary/5">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {featuredArtworks.map((artwork) => (
              <div key={artwork._id || artwork.slug} className="w-full flex-shrink-0">
                <Link href={`/artwork/${artwork.slug}`} className="block relative h-96 md:h-[520px] group">
                  <Image
                    src={artwork.image || "/placeholder.svg"}
                    alt={artwork.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white/80 text-xs font-medium mb-3">
                          {artwork.category}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-playfair font-bold text-white mb-2">
                          {artwork.title}
                        </h3>
                      </div>
                      <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-sm text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        <Eye className="h-4 w-4" />
                        View
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation arrows */}
        <Button
          variant="outline"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-sm border-white/30 hover:bg-white dark:hover:bg-black/70 shadow-lg"
          onClick={goToPrevious}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-sm border-white/30 hover:bg-white dark:hover:bg-black/70 shadow-lg"
          onClick={goToNext}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

        {/* Dot indicators + counter */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="flex gap-2">
            {featuredArtworks.map((_, index) => (
              <button
                key={index}
                className={`rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "w-8 h-2.5 bg-primary"
                    : "w-2.5 h-2.5 bg-primary/25 hover:bg-primary/40"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground font-medium">
            {currentIndex + 1} / {featuredArtworks.length}
          </span>
        </div>
      </div>
    </section>
  )
}
