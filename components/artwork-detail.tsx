"use client"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Mail, ArrowLeft, ZoomIn, ChevronRight } from "lucide-react"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { trackArtworkView, trackWhatsAppClick } from "@/lib/analytics"
import { useEffect } from "react"

interface Artwork {
  _id?: string
  id?: string | number
  title: string
  category: string
  image: string
  price: string
  available: boolean
  slug: string
  description: string
  medium: string
  dimensions: string
  year: string
}

interface Props {
  artwork: Artwork
}

export function ArtworkDetail({ artwork }: Props) {
  const whatsappMessage = encodeURIComponent(
    `Hi Pushpa! I loved your artwork "${artwork.title}". Is it available for purchase?`,
  )

  useEffect(() => {
    trackArtworkView(artwork.title, artwork.slug)
  }, [artwork.title, artwork.slug])

  return (
    <div className="min-h-screen py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/gallery" className="hover:text-foreground transition-colors">Gallery</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium">{artwork.title}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Image Section */}
          <div className="space-y-4">
            <Dialog>
              <DialogTrigger asChild>
                <div className="relative group cursor-pointer rounded-3xl overflow-hidden shadow-xl shadow-primary/5">
                  <Image
                    src={artwork.image || "/placeholder.svg"}
                    alt={artwork.title}
                    width={800}
                    height={800}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-black/70 text-foreground text-sm font-medium opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100">
                      <ZoomIn className="h-4 w-4" />
                      View Full Size
                    </div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl rounded-3xl p-2">
                <Image
                  src={artwork.image || "/placeholder.svg"}
                  alt={artwork.title}
                  width={800}
                  height={800}
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </DialogContent>
            </Dialog>
          </div>

          {/* Details Section */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="outline" className="rounded-full px-3 py-1">{artwork.category}</Badge>
                {!artwork.available && (
                  <Badge className="rounded-full px-3 py-1 bg-foreground/80 text-background">Sold</Badge>
                )}
              </div>

              <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4">{artwork.title}</h1>

              <p className="text-3xl font-bold text-primary mb-6">{artwork.price}</p>

              <p className="text-muted-foreground text-lg leading-relaxed">{artwork.description}</p>
            </div>

            {/* Artwork Details */}
            <Card className="rounded-2xl border-border/50 overflow-hidden">
              <CardContent className="p-6">
                <h3 className="font-playfair font-semibold text-lg mb-4">Artwork Details</h3>
                <div className="artistic-divider w-10 mb-5" />
                <div className="grid grid-cols-2 gap-y-5 gap-x-6 text-sm">
                  <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Medium</p>
                    <p className="font-medium">{artwork.medium}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Dimensions</p>
                    <p className="font-medium">{artwork.dimensions}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Year</p>
                    <p className="font-medium">{artwork.year}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Category</p>
                    <p className="font-medium">{artwork.category}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            {artwork.available ? (
              <div className="space-y-3">
                <Button asChild size="lg" className="w-full text-base rounded-full py-6 hover-glow group">
                  <Link
                    href={`https://wa.me/918397046569?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(artwork.title, "artwork_detail")}
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Order via WhatsApp
                  </Link>
                </Button>

                <Button asChild variant="outline" size="lg" className="w-full text-base rounded-full py-6 bg-transparent border-primary/30 hover:bg-primary/5">
                  <Link href="/contact">
                    <Mail className="mr-2 h-5 w-5" />
                    Email Inquiry
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="text-center p-8 rounded-2xl bg-warm-section border border-border/50">
                <p className="text-muted-foreground mb-4">
                  This artwork has been sold, but you can inquire about similar pieces or commission a custom artwork.
                </p>
                <Button asChild className="rounded-full">
                  <Link href="/contact">Contact for Custom Work</Link>
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Back button */}
        <div className="mt-16">
          <Button asChild variant="ghost" className="rounded-full group">
            <Link href="/gallery">
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Gallery
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
