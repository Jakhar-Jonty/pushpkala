import { HeroSection } from "@/components/hero-section"
import { FeaturedCarousel } from "@/components/featured-carousel"
import { AboutSnippet } from "@/components/about-snippet"
import { ContactCTA } from "@/components/contact-cta"
import { getSiteSettings } from "@/lib/settings"

// Settings are admin-editable; render fresh so updated content/images show immediately.
export const dynamic = "force-dynamic"

const BASE_URL = "https://pushpkala.vercel.app"

export default async function HomePage() {
  const settings = await getSiteSettings()

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Pushpa",
    url: BASE_URL,
    sameAs: [
      settings?.instagramUrl || "https://www.instagram.com/pushpkla_studio/",
    ],
    jobTitle: "Visual Artist",
    description:
      "Pushpa is a visual artist creating oil paintings, watercolors, sketches, and acrylic artworks. Available for custom commissions.",
    knowsAbout: ["Oil Painting", "Watercolor", "Sketch", "Acrylic", "Digital Art"],
  }
  
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PushpKala",
    url: BASE_URL,
    description: settings?.heroDescription || "The artistic universe of Pushpa — a digital gallery showcasing paintings, sketches, and custom commissions.",
    author: {
      "@type": "Person",
      name: "Pushpa",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/gallery`,
      },
      "query-input": "required name=search_term_string",
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <div className="space-y-0">
        <HeroSection settings={settings} />
        <div className="py-20">
          <FeaturedCarousel />
        </div>
        <AboutSnippet settings={settings} />
        <ContactCTA />
      </div>
    </>
  )
}
