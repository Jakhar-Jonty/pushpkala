import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { ISiteSettings } from "@/lib/models/SiteSettings"

interface HeroSectionProps {
  settings: Partial<ISiteSettings> | null
}

export function HeroSection({ settings }: HeroSectionProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-warm-gradient">
      {/* Decorative floating blobs */}
      <div className="decorative-blob w-96 h-96 bg-primary top-10 -left-48 animate-gentle-pulse" />
      <div className="decorative-blob w-80 h-80 bg-accent -top-20 right-10 animate-gentle-pulse" style={{ animationDelay: "2s" }} />
      <div className="decorative-blob w-64 h-64 bg-primary bottom-20 right-1/4 animate-gentle-pulse" style={{ animationDelay: "4s" }} />
      <div className="decorative-blob w-48 h-48 bg-accent bottom-10 -left-20 animate-gentle-pulse" style={{ animationDelay: "3s" }} />

      {/* Decorative circles */}
      <div className="absolute top-20 right-20 w-2 h-2 rounded-full bg-primary/30 animate-float" />
      <div className="absolute top-40 left-1/4 w-3 h-3 rounded-full bg-accent/20 animate-float-delayed" />
      <div className="absolute bottom-32 right-1/3 w-2 h-2 rounded-full bg-primary/20 animate-float" style={{ animationDelay: "1s" }} />

      {/* Large decorative ring */}
      <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-primary/5 animate-spin-slow" />
      <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-accent/5 animate-spin-slow" style={{ animationDirection: "reverse" }} />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        {/* Greeting badge */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
            <Sparkles className="h-3.5 w-3.5" />
            Welcome to the Artistic Universe
          </span>
        </div>

        <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-100">
          <span className="text-gradient">{settings?.heroTitle || "PushpKala"}</span>
        </h1>

        <p className="font-cormorant text-2xl md:text-3xl text-muted-foreground mb-4 italic animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          {settings?.heroSubtitle || "The Artistic Universe of Pushpa"}
        </p>

        <p className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          {settings?.heroDescription || "Step into a world where creativity blooms like flowers, where every stroke tells a story, and where art becomes a bridge between the soul and the canvas."}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          <Button asChild size="lg" className="text-base px-8 py-6 rounded-full hover-glow group">
            <Link href="/gallery">
              Explore Gallery
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-base px-8 py-6 rounded-full bg-transparent border-primary/30 hover:bg-primary/5">
            <Link href="/about">About the Artist</Link>
          </Button>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
