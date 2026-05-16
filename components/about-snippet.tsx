import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { ISiteSettings } from "@/lib/models/SiteSettings"

interface AboutSnippetProps {
  settings: Partial<ISiteSettings> | null
}

export function AboutSnippet({ settings }: AboutSnippetProps) {
  return (
    <section className="relative overflow-hidden bg-warm-section py-20">
      {/* Decorative elements */}
      <div className="decorative-blob w-72 h-72 bg-accent -top-36 right-0" />
      <div className="decorative-blob w-56 h-56 bg-primary bottom-0 -left-28" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
              <Image
                src={settings?.artistPhotoHome || "/placeholder.svg?height=500&width=400"}
                alt="Pushpa working on her art"
                width={400}
                height={500}
                className="w-full h-auto object-cover aspect-[4/5]"
              />
            </div>
            {/* Decorative accent shapes */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-2xl bg-primary/10 -z-10 rotate-12" />
            <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-accent/10 -z-10" />
          </div>

          {/* Text content */}
          <div className="space-y-6">
            <div>
              <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">The Artist</p>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-2">
                {settings?.aboutTitle || "Meet Pushpa"}
              </h2>
              <div className="artistic-divider w-16 mt-4 mb-6" />
            </div>

            <blockquote className="font-cormorant text-xl md:text-2xl italic text-muted-foreground border-l-2 border-primary/30 pl-6">
              {settings?.aboutSubtitle || '"I create because I must. Every canvas is a conversation between my heart and the world."'}
            </blockquote>

            <div className="text-muted-foreground leading-relaxed space-y-4 whitespace-pre-wrap">
              {settings?.aboutBio || `Pushpa's journey began with a simple pencil and paper, but her passion has blossomed into a universe of colors, emotions, and stories. Each piece is a window into her soul, a moment captured in time, a feeling transformed into visual poetry.\n\nFrom delicate watercolor florals to bold oil paintings that speak of dreams and aspirations, her work transcends traditional boundaries and invites viewers into a world where art becomes a language of the heart.`}
            </div>

            <Button asChild size="lg" className="rounded-full hover-glow group mt-2">
              <Link href="/about">
                Read Full Story
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
