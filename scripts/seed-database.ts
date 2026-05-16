import dbConnect from "../lib/dbConnect"
import Artwork from "../lib/models/Artwork"

const sampleArtworks = [
  {
    title: "Sunset Forest",
    description:
      "A mesmerizing oil painting that captures the golden hour in a mystical forest. The interplay of light and shadow creates a dreamlike atmosphere that transports viewers to a world of tranquility and wonder.",
    category: "Oil Painting",
    price: "₹15,000",
    medium: "Oil on Canvas",
    dimensions: '24" x 18"',
    year: "2024",
    available: true,
    slug: "sunset-forest",
    image: "/placeholder.svg?height=800&width=800",
    featured: true,
  },
  {
    title: "Dancing Petals",
    description:
      "Delicate watercolor strokes bring cherry blossoms to life in this ethereal composition. Each petal seems to dance in an invisible breeze, creating a sense of movement and grace.",
    category: "Watercolor",
    price: "₹8,000",
    medium: "Watercolor on Paper",
    dimensions: '16" x 12"',
    year: "2024",
    available: true,
    slug: "dancing-petals",
    image: "/placeholder.svg?height=800&width=800",
    featured: true,
  },
  {
    title: "Urban Dreams",
    description:
      "A monochromatic sketch capturing the hustle and bustle of a modern cityscape, blending architectural precision with the fluidity of human movement.",
    category: "Sketch",
    price: "₹5,000",
    medium: "Graphite on Paper",
    dimensions: '18" x 12"',
    year: "2023",
    available: false,
    slug: "urban-dreams",
    image: "/placeholder.svg?height=800&width=800",
    featured: true,
  },
  {
    title: "Ocean Whispers",
    description:
      "An acrylic masterpiece that captures the serene beauty of ocean waves meeting the shore, with subtle color gradients that evoke peace and tranquility.",
    category: "Acrylic",
    price: "₹12,000",
    medium: "Acrylic on Canvas",
    dimensions: '20" x 16"',
    year: "2024",
    available: true,
    slug: "ocean-whispers",
    image: "/placeholder.svg?height=800&width=800",
    featured: false,
  },
  {
    title: "Mountain Serenity",
    description:
      "A breathtaking oil painting of mountain peaks bathed in morning light, showcasing the majestic beauty of nature's grandeur.",
    category: "Oil Painting",
    price: "₹18,000",
    medium: "Oil on Canvas",
    dimensions: '30" x 24"',
    year: "2024",
    available: true,
    slug: "mountain-serenity",
    image: "/placeholder.svg?height=800&width=800",
    featured: false,
  },
]

async function seedDatabase() {
  try {
    await dbConnect()

    // Clear existing artworks
    await Artwork.deleteMany({})

    // Insert sample artworks
    await Artwork.insertMany(sampleArtworks)

    console.log("Database seeded successfully!")
    process.exit(0)
  } catch (error) {
    console.error("Error seeding database:", error)
    process.exit(1)
  }
}

seedDatabase()
