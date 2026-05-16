"use client"

import { useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface LightboxImage {
  src: string
  title: string
  category: string
  price: string
  slug: string
  available: boolean
}

interface LightboxProps {
  images: LightboxImage[]
  currentIndex: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({ images, currentIndex, onClose, onNavigate }: LightboxProps) {
  const current = images[currentIndex]
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex < images.length - 1

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft" && hasPrev) onNavigate(currentIndex - 1)
      if (e.key === "ArrowRight" && hasNext) onNavigate(currentIndex + 1)
    },
    [onClose, onNavigate, currentIndex, hasPrev, hasNext]
  )

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [handleKeyDown])

  if (!current) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Main content — stop propagation so clicking image doesn't close */}
      <div
        className="relative flex flex-col items-center max-w-5xl w-full mx-4 max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white/70 hover:text-white transition-colors z-10"
          aria-label="Close lightbox"
        >
          <X className="h-7 w-7" />
        </button>

        {/* Image */}
        <div className="relative w-full max-h-[70vh] flex items-center justify-center">
          <Image
            src={current.src || "/placeholder.svg"}
            alt={current.title}
            width={900}
            height={700}
            className="max-h-[70vh] w-auto object-contain rounded-2xl shadow-2xl"
            priority
          />

          {/* Prev arrow */}
          {hasPrev && (
            <button
              onClick={() => onNavigate(currentIndex - 1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors backdrop-blur-sm"
              aria-label="Previous artwork"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Next arrow */}
          {hasNext && (
            <button
              onClick={() => onNavigate(currentIndex + 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 text-white hover:bg-black/70 transition-colors backdrop-blur-sm"
              aria-label="Next artwork"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>

        {/* Info bar */}
        <div className="mt-4 flex items-center justify-between w-full bg-black/50 backdrop-blur-sm rounded-2xl px-5 py-3 text-white">
          <div className="min-w-0">
            <h3 className="font-playfair text-lg font-semibold truncate">{current.title}</h3>
            <p className="text-white/60 text-sm">{current.category}</p>
          </div>
          <div className="flex items-center gap-4 flex-shrink-0 ml-4">
            <span className="text-primary font-semibold">{current.price}</span>
            {!current.available && (
              <span className="px-2 py-0.5 rounded-full bg-white/15 text-white/80 text-xs">Sold</span>
            )}
            <Button asChild size="sm" variant="outline" className="rounded-full border-white/30 text-white hover:bg-white/10 hover:text-white gap-1.5">
              <Link href={`/artwork/${current.slug}`}>
                <ExternalLink className="h-3.5 w-3.5" />
                Full Details
              </Link>
            </Button>
          </div>
        </div>

        {/* Dot indicators */}
        {images.length > 1 && (
          <div className="flex gap-1.5 mt-3">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => onNavigate(i)}
                className={`rounded-full transition-all duration-200 ${
                  i === currentIndex ? "w-6 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
