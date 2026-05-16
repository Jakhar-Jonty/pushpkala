import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"
import { Analytics } from "@vercel/analytics/react"
import { Suspense } from "react"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://pushpkala.vercel.app"),
  title: {
    default: "PushpKala - The Artistic Universe of Pushpa",
    template: "%s | PushpKala",
  },
  description:
    "Discover beautiful sketches, paintings, and artwork by Pushpa. A digital art gallery showcasing creativity and passion with custom commission services.",
  keywords: [
    "art",
    "paintings",
    "sketches",
    "artist",
    "portfolio",
    "gallery",
    "commission",
    "custom artwork",
    "oil painting",
    "watercolor",
    "Pushpa",
    "Indian artist",
  ],
  authors: [{ name: "Pushpa", url: "https://pushpkala.vercel.app" }],
  creator: "Pushpa",
  publisher: "PushpKala",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pushpkala.vercel.app",
    siteName: "PushpKala",
    title: "PushpKala - The Artistic Universe of Pushpa",
    description: "Discover beautiful sketches, paintings, and artwork by Pushpa. Custom commissions available.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PushpKala - Artistic Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PushpKala - The Artistic Universe of Pushpa",
    description: "Discover beautiful sketches, paintings, and artwork by Pushpa. Custom commissions available.",
    images: ["/og-image.jpg"],
    creator: "@pushpkala",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://pushpkala.vercel.app" />
      </head>
      <body className={`${inter.variable} ${playfair.variable} ${cormorant.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Suspense fallback={null}>
            <Navigation />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <Toaster />
            <Analytics />
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  )
}
