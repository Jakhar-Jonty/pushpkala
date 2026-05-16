// Analytics utility functions
export const trackEvent = (eventName: string, properties?: Record<string, any>) => {
  try {
    // Track with Vercel Analytics
    if (typeof window !== "undefined" && (window as any).va) {
      ;(window as any).va("track", eventName, properties)
    }

    // Store locally for admin dashboard (only in browser)
    if (typeof window !== "undefined" && window.localStorage) {
      const events = JSON.parse(localStorage.getItem("pushpkala_events") || "[]")
      events.push({
        event: eventName,
        properties,
        timestamp: new Date().toISOString(),
      })

      // Keep only last 1000 events
      if (events.length > 1000) {
        events.splice(0, events.length - 1000)
      }

      localStorage.setItem("pushpkala_events", JSON.stringify(events))
    }
  } catch (error) {
    console.warn("Analytics tracking failed:", error)
  }
}

export const trackArtworkView = (artworkTitle: string, artworkSlug: string) => {
  trackEvent("artwork_viewed", {
    title: artworkTitle,
    slug: artworkSlug,
  })
}

export const trackWhatsAppClick = (artworkTitle?: string, context?: string) => {
  trackEvent("whatsapp_clicked", {
    artwork: artworkTitle,
    context: context || "general",
  })
}

export const trackEmailInquiry = (context: string) => {
  trackEvent("email_inquiry", {
    context,
  })
}

export const trackCommissionRequest = (type: string) => {
  trackEvent("commission_request", {
    type,
  })
}
