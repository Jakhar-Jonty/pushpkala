import { GalleryGrid } from "@/components/gallery-grid"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Gallery - PushpKala.art",
  description:
    "Browse through Pushpa's complete collection of artworks including oil paintings, watercolors, sketches, and more.",
}

export default function GalleryPage() {
  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Collection</p>
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-4">Art Gallery</h1>
          <div className="artistic-divider w-20 mx-auto mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore the complete collection of artworks, each piece crafted with passion and dedication.
          </p>
        </div>

        <GalleryGrid />
      </div>
    </div>
  )
}
