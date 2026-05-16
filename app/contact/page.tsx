import { ContactForm } from "@/components/contact-form"
import { ContactInfo } from "@/components/contact-info"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact - PushpKala.art",
  description: "Get in touch with Pushpa for artwork inquiries, custom commissions, or collaborations.",
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden bg-warm-gradient py-20 md:py-28">
        <div className="decorative-blob w-72 h-72 bg-accent -top-36 left-10" />
        <div className="decorative-blob w-56 h-56 bg-primary bottom-0 -right-28" />

        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">Reach Out</p>
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6">Get in Touch</h1>
          <div className="artistic-divider w-20 mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you&apos;re interested in purchasing artwork, commissioning a custom piece, or simply want to connect,
            I&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-card rounded-3xl border border-border/50 p-6 md:p-10 shadow-xl shadow-primary/5">
                <h2 className="font-playfair text-2xl font-bold mb-2">Send a Message</h2>
                <div className="artistic-divider w-12 mb-8" />
                <ContactForm />
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
