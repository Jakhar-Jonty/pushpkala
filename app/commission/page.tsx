import { CommissionRequestForm } from "@/components/commission-request-form"
import type { Metadata } from "next"
import { MessageSquare, Palette, Truck } from "lucide-react"

export const metadata: Metadata = {
  title: "Commission Request - PushpKala.art",
  description:
    "Request a custom artwork commission from Pushpa. Personalized paintings, portraits, and artistic creations.",
}

const steps = [
  {
    icon: MessageSquare,
    title: "Share Your Vision",
    description: "Tell me about the artwork you envision — style, size, colors, and any special details.",
  },
  {
    icon: Palette,
    title: "Creation Process",
    description: "I'll bring your vision to life, sharing progress updates along the way.",
  },
  {
    icon: Truck,
    title: "Delivery",
    description: "Your custom artwork is carefully packaged and delivered to your doorstep.",
  },
]

export default function CommissionPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative overflow-hidden bg-warm-gradient py-20 md:py-28">
        <div className="decorative-blob w-80 h-80 bg-primary -top-40 -right-20" />
        <div className="decorative-blob w-64 h-64 bg-accent bottom-0 left-10" />

        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">Custom Artwork</p>
          <h1 className="font-playfair text-5xl md:text-6xl font-bold mb-6">Commission Request</h1>
          <div className="artistic-divider w-20 mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Bring your vision to life with a custom artwork. Share your ideas and let&apos;s create something beautiful together.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Process</p>
            <h2 className="font-playfair text-3xl font-bold mb-4">How It Works</h2>
            <div className="artistic-divider w-16 mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.title} className="text-center p-8 rounded-2xl bg-card border border-border/50 hover-glow relative">
                  {/* Step number */}
                  <span className="absolute top-4 right-4 text-4xl font-playfair font-bold text-primary/10">
                    {index + 1}
                  </span>
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10 mb-6">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-playfair font-semibold text-lg mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-warm-section py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-medium tracking-widest uppercase mb-3">Get Started</p>
            <h2 className="font-playfair text-3xl font-bold mb-4">Tell Me About Your Vision</h2>
            <div className="artistic-divider w-16 mx-auto" />
          </div>

          <div className="bg-card rounded-3xl border border-border/50 p-6 md:p-10 shadow-xl shadow-primary/5">
            <CommissionRequestForm />
          </div>
        </div>
      </section>
    </div>
  )
}
