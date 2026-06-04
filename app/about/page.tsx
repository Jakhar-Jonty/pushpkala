import Image from "next/image"
import type { Metadata } from "next"
import { Paintbrush, Palette, Droplets, PenTool, Monitor } from "lucide-react"
import { getSiteSettings } from "@/lib/settings"

// Settings are admin-editable; render fresh so updated content/images show immediately.
export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "About Pushpa - PushpKala.art",
  description: "Learn about Pushpa's artistic journey, philosophy, and the inspiration behind her beautiful artworks.",
}

const mediums = [
  { icon: Paintbrush, label: "Oil Painting", description: "Bold textures and rich colors" },
  { icon: Droplets, label: "Watercolor", description: "Fluid, ethereal compositions" },
  { icon: PenTool, label: "Sketching", description: "Detailed graphite & charcoal" },
  { icon: Palette, label: "Acrylic", description: "Vibrant modern expressions" },
  { icon: Monitor, label: "Digital Art", description: "Contemporary digital works" },
]



export default async function AboutPage() {
  const settings = await getSiteSettings()

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-warm-gradient py-20 md:py-28">
        <div className="decorative-blob w-80 h-80 bg-primary -top-40 right-0" />
        <div className="decorative-blob w-64 h-64 bg-accent bottom-0 -left-32" />

        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">The Artist</p>
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6">
            {settings?.aboutTitle || "About Pushpa"}
          </h1>
          <div className="artistic-divider w-20 mx-auto mb-6" />
          <p className="font-cormorant text-2xl italic text-muted-foreground">
            &ldquo;{settings?.aboutSubtitle || "I create because I must."}&rdquo;
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
                <Image
                  src={settings?.artistPhotoAbout || "/placeholder.svg?height=600&width=500"}
                  alt="Pushpa in her studio"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover aspect-[5/6]"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-28 h-28 rounded-2xl bg-primary/10 -z-10 rotate-12" />
              <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-accent/10 -z-10" />
            </div>

            <div className="space-y-6">
              <div>
                <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Her Story</p>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold">The Journey Begins</h2>
                <div className="artistic-divider w-12 mt-4 mb-6" />
              </div>
              <div className="text-muted-foreground leading-relaxed space-y-4 whitespace-pre-wrap">
                {settings?.aboutBio || `Pushpa's artistic journey began in childhood, with a simple pencil and an endless imagination. What started as doodles in school notebooks has blossomed into a passionate pursuit of capturing beauty, emotion, and stories through various mediums.\n\nHer work is characterized by a deep connection to nature, human emotions, and the subtle interplay of light and shadow. Each piece is not just a painting or sketch, but a window into her soul and a reflection of her unique perspective on the world.`}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-warm-section py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center">
            <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Philosophy</p>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">Artistic Philosophy</h2>
            <div className="artistic-divider w-16 mx-auto" />
          </div>

          <div className="space-y-6 text-center max-w-3xl mx-auto">
            <div className="text-muted-foreground leading-relaxed text-lg whitespace-pre-wrap">
              {settings?.aboutPhilosophy || `"Art is not what you see, but what you make others see." This philosophy guides every stroke of Pushpa's brush. She believes that art should evoke emotion, tell stories, and create connections between the artist and the viewer.`}
            </div>
          </div>
        </div>
      </section>

      {/* Mediums Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Skills</p>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-4">Artistic Mediums</h2>
            <div className="artistic-divider w-16 mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {mediums.map((medium) => {
              const Icon = medium.icon
              return (
                <div
                  key={medium.label}
                  className="text-center p-6 rounded-2xl bg-card border border-border/50 hover-glow group"
                >
                  <div className="inline-flex p-3 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{medium.label}</h3>
                  <p className="text-muted-foreground text-xs">{medium.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>



      {/* Quote Section */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative p-10 md:p-16 rounded-3xl bg-warm-gradient border border-border/50 text-center">
            <div className="decorative-blob w-48 h-48 bg-primary -top-24 -left-24" />
            <div className="decorative-blob w-36 h-36 bg-accent -bottom-18 -right-18" />

            <span className="font-playfair text-6xl text-primary/20 leading-none block mb-4">&ldquo;</span>
            <blockquote className="relative">
              <p className="font-cormorant text-xl md:text-2xl italic text-foreground leading-relaxed mb-6">
                Every canvas is a new world, every brushstroke a new possibility. I don&apos;t just paint what I see — I
                paint what I feel, what I dream, and what I hope others will discover within themselves.
              </p>
              <footer className="text-primary font-medium">— Pushpa</footer>
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  )
}
