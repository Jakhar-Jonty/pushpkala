import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Mail, Instagram, MapPin, Clock, ArrowRight } from "lucide-react"

export function ContactInfo() {
  const whatsappMessage = encodeURIComponent(
    "Hi Pushpa! I discovered your beautiful artwork on PushpKala.art and would love to connect.",
  )

  return (
    <div className="space-y-6">
      {/* Connect Card */}
      <div className="rounded-2xl bg-card border border-border/50 p-6 hover-glow">
        <h3 className="font-playfair text-lg font-semibold mb-2">Let&apos;s Connect</h3>
        <div className="artistic-divider w-10 mb-5" />
        <div className="space-y-3">
          <a
            href={`https://wa.me/918397046569?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary/5 transition-colors group"
          >
            <span className="p-2.5 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <MessageCircle className="h-4 w-4 text-primary" />
            </span>
            <div>
              <p className="font-medium text-sm">WhatsApp</p>
              <p className="text-muted-foreground text-xs">+91 83970 46569</p>
            </div>
          </a>

          <a
            href="mailto:pushpa@pushpkala.art"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary/5 transition-colors group"
          >
            <span className="p-2.5 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Mail className="h-4 w-4 text-primary" />
            </span>
            <div>
              <p className="font-medium text-sm">Email</p>
              <p className="text-muted-foreground text-xs">pushpa@pushpkala.art</p>
            </div>
          </a>

          <a
            href="https://www.instagram.com/pushpkla_studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary/5 transition-colors group"
          >
            <span className="p-2.5 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Instagram className="h-4 w-4 text-primary" />
            </span>
            <div>
              <p className="font-medium text-sm">Instagram</p>
              <p className="text-muted-foreground text-xs">@pushpkala.art</p>
            </div>
          </a>
        </div>
      </div>

      {/* Info Card */}
      <div className="rounded-2xl bg-card border border-border/50 p-6 space-y-5">
        <div className="flex items-start gap-3">
          <span className="p-2 rounded-xl bg-muted/50 mt-0.5">
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </span>
          <div>
            <p className="font-medium text-sm">Studio Location</p>
            <p className="text-muted-foreground text-xs">Available for studio visits by appointment</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="p-2 rounded-xl bg-muted/50 mt-0.5">
            <Clock className="h-4 w-4 text-muted-foreground" />
          </span>
          <div>
            <p className="font-medium text-sm">Response Time</p>
            <p className="text-muted-foreground text-xs">Usually within 24 hours</p>
          </div>
        </div>
      </div>

      {/* Commission CTA */}
      <div className="rounded-2xl bg-warm-section border border-border/50 p-6">
        <h3 className="font-playfair font-semibold mb-3">Commission Work</h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          Interested in a custom piece? I love creating personalized artworks that capture special moments.
        </p>
        <Button asChild className="rounded-full group" size="sm">
          <Link href="/commission">
            Request Commission
            <ArrowRight className="ml-2 h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
