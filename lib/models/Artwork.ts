import mongoose from "mongoose"

export interface IArtwork {
  _id?: string
  title: string
  description: string
  category: string
  price: string
  medium: string
  dimensions: string
  year: string
  available: boolean
  slug: string
  image: string
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

const ArtworkSchema = new mongoose.Schema<IArtwork>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Oil Painting", "Watercolor", "Sketch", "Acrylic", "Digital"],
    },
    price: {
      type: String,
      required: true,
    },
    medium: {
      type: String,
      required: true,
    },
    dimensions: {
      type: String,
      required: true,
    },
    year: {
      type: String,
      required: true,
    },
    available: {
      type: Boolean,
      default: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    image: {
      type: String,
      required: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
)

// Create index for better query performance
ArtworkSchema.index({ category: 1, available: 1 })
ArtworkSchema.index({ featured: 1 })
ArtworkSchema.index({ slug: 1 })

export default mongoose.models.Artwork || mongoose.model<IArtwork>("Artwork", ArtworkSchema)
