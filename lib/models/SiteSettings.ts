import mongoose from "mongoose"

export interface ISiteSettings {
  _id?: string
  // Images
  artistPhotoHome: string
  artistPhotoAbout: string
  // Hero section
  heroTitle: string
  heroSubtitle: string
  heroDescription: string
  // About section
  aboutTitle: string
  aboutSubtitle: string
  aboutBio: string
  aboutPhilosophy: string
  // Social/Contact
  instagramUrl: string
  whatsappNumber: string
  updatedAt?: Date
}

const SiteSettingsSchema = new mongoose.Schema<ISiteSettings>(
  {
    artistPhotoHome: { type: String, default: "" },
    artistPhotoAbout: { type: String, default: "" },
    heroTitle: { type: String, default: "Welcome to PushpKala.art" },
    heroSubtitle: { type: String, default: "The Artistic Universe of Pushpa" },
    heroDescription: {
      type: String,
      default: "Step into a world where creativity blooms like flowers, where every stroke tells a story, and where art becomes a bridge between the soul and the canvas.",
    },
    aboutTitle: { type: String, default: "About the Artist" },
    aboutSubtitle: { type: String, default: "\"I create because I must.\"" },
    aboutBio: {
      type: String,
      default: "Pushpa's artistic journey began in childhood, with a simple pencil and an endless imagination. What started as doodles in school notebooks has blossomed into a passionate pursuit of capturing beauty, emotion, and stories through various mediums.\n\nHer work is characterized by a deep connection to nature, human emotions, and the subtle interplay of light and shadow. Each piece is not just a painting or sketch, but a window into her soul and a reflection of her unique perspective on the world.",
    },
    aboutPhilosophy: {
      type: String,
      default: "\"Art is not what you see, but what you make others see.\" This philosophy guides every stroke of Pushpa's brush. She believes that art should evoke emotion, tell stories, and create connections between the artist and the viewer.",
    },
    instagramUrl: { type: String, default: "https://www.instagram.com/pushpkla_studio/" },
    whatsappNumber: { type: String, default: "918397046569" },
  },
  { timestamps: true }
)

export default mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema)
