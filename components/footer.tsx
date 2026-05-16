"use client"

import Link from "next/link"
import { Instagram, Mail, MessageCircle, Heart, Palette } from "lucide-react"

const quickLinks = [
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/commission", label: "Commission" },
  { href: "/contact", label: "Contact" },
]

// Static year to avoid server/client hydration mismatch
const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const whatsappMessage = encodeURIComponent(
    "Hi Pushpa! I discovered your beautiful artwork on PushpKala.art and I'm interested in learning more.",
  )

  return (
    <footer className="relative overflow-hidden bg-warm-section border-t border-border/50">
      {/* Decorative blobs */}
      <div className="decorative-blob w-64 h-64 bg-primary -top-32 -left-32" />
      <div className="decorative-blob w-48 h-48 bg-accent -bottom-24 -right-24" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <Palette className="h-6 w-6 text-primary" />
              <span className="font-playfair text-2xl font-bold text-gradient">PushpKala</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              Where creativity blooms like flowers. Each stroke tells a story, each canvas holds a dream.
            </p>
            <p className="font-cormorant text-lg italic text-muted-foreground">
              "Art is the language of the soul."
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-playfair text-lg font-semibold">Quick Links</h3>
            <div className="artistic-divider w-12 mb-4" />
            <nav className="flex flex-col space-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h3 className="font-playfair text-lg font-semibold">Connect</h3>
            <div className="artistic-divider w-12 mb-4" />
            <div className="flex flex-col space-y-3">
              <a
                href="https://www.instagram.com/pushpkla_studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors w-fit group"
              >
                <span className="p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Instagram className="h-4 w-4" />
                </span>
                Instagram
              </a>
              <a
                href={`https://wa.me/918397046569?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors w-fit group"
              >
                <span className="p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <MessageCircle className="h-4 w-4" />
                </span>
                WhatsApp
              </a>
              <a
                href="mailto:pushpa@pushpkala.art"
                className="inline-flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors w-fit group"
              >
                <span className="p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-4 w-4" />
                </span>
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="artistic-divider mt-12 mb-6" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {CURRENT_YEAR} PushpKala. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/admin/login" className="hover:text-primary transition-colors">
              Admin Access
            </Link>
            <p className="inline-flex items-center gap-1">
              Made with <Heart className="h-3.5 w-3.5 text-primary fill-primary" /> by Pushpa
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
