import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Mail, ArrowRight } from "lucide-react"

export function ContactCTA() {
  const whatsappMessage = encodeURIComponent(
    "Hi Pushpa! I discovered your beautiful artwork on PushpKala.art and I'm interested in learning more about your pieces.",
  )

  return (
    <section className="relative overflow-hidden py-24">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-warm-gradient" />

      {/* Decorative elements */}
      <div className="decorative-blob w-96 h-96 bg-primary top-0 left-1/4" />
      <div className="decorative-blob w-64 h-64 bg-accent bottom-0 right-1/4" />

      <div className="relative max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">Get in Touch</p>
        <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">
          Interested in Buying or Collaborating?
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          Every piece tells a story, and every story deserves a home. Reach out to discuss custom
          commissions, purchases, or simply to share your thoughts about the artwork.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="text-base px-8 py-6 rounded-full hover-glow group">
            <Link href={`https://wa.me/918397046569?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" />
              Order on WhatsApp
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-base px-8 py-6 rounded-full bg-transparent border-primary/30 hover:bg-primary/5">
            <Link href="/contact">
              <Mail className="mr-2 h-5 w-5" />
              Send a Message
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
