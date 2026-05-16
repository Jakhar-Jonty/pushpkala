"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2, Eye, Star } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface Artwork {
  _id: string
  title: string
  category: string
  image: string
  price: string
  available: boolean
  featured: boolean
  slug: string
}

interface Props {
  onEdit: (artwork: any) => void
  refreshTrigger?: number
}

export function ArtworkList({ onEdit, refreshTrigger }: Props) {
  const { toast } = useToast()
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchArtworks = async () => {
    try {
      setIsLoading(true)
      const response = await fetch("/api/artworks?limit=50")

      if (!response.ok) {
        throw new Error("Failed to fetch artworks")
      }

      const data = await response.json()
      setArtworks(data.artworks)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load artworks. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchArtworks()
  }, [refreshTrigger])

  const handleDelete = async (id: string, title: string) => {
    try {
      const response = await fetch(`/api/artworks/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Failed to delete artwork")
      }

      setArtworks(artworks.filter((artwork) => artwork._id !== id))
      toast({
        title: "Artwork Deleted",
        description: `"${title}" has been removed from your portfolio.`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete artwork. Please try again.",
        variant: "destructive",
      })
    }
  }

  const toggleAvailability = async (id: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/artworks/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ available: !currentStatus }),
      })

      if (!response.ok) {
        throw new Error("Failed to update status")
      }

      setArtworks(artworks.map((artwork) => (artwork._id === id ? { ...artwork, available: !currentStatus } : artwork)))

      toast({
        title: "Status Updated",
        description: `Artwork is now ${!currentStatus ? "available" : "unavailable"} for purchase.`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update status. Please try again.",
        variant: "destructive",
      })
    }
  }

  const toggleFeatured = async (id: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/artworks/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ featured: !currentStatus }),
      })

      if (!response.ok) {
        throw new Error("Failed to update featured status")
      }

      setArtworks(artworks.map((artwork) => (artwork._id === id ? { ...artwork, featured: !currentStatus } : artwork)))

      toast({
        title: "Featured Status Updated",
        description: `Artwork is now ${!currentStatus ? "featured" : "not featured"}.`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update featured status. Please try again.",
        variant: "destructive",
      })
    }
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <div className="animate-pulse">
                <div className="bg-muted h-48 rounded-lg mb-4" />
                <div className="space-y-2">
                  <div className="bg-muted h-4 rounded w-3/4" />
                  <div className="bg-muted h-4 rounded w-1/2" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (artworks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No artworks found. Add your first artwork to get started!</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {artworks.map((artwork) => (
        <Card key={artwork._id}>
          <CardContent className="p-4">
            <div className="relative mb-4">
              <Image
                src={artwork.image || "/placeholder.svg"}
                alt={artwork.title}
                width={300}
                height={200}
                className="w-full h-48 object-cover rounded-lg"
              />
              <div className="absolute top-2 right-2 flex gap-1">
                {artwork.featured && (
                  <Badge variant="default" className="bg-yellow-500">
                    <Star className="h-3 w-3 mr-1" />
                    Featured
                  </Badge>
                )}
                <Badge variant={artwork.available ? "default" : "secondary"}>
                  {artwork.available ? "Available" : "Sold"}
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-semibold text-lg">{artwork.title}</h3>
              <p className="text-sm text-muted-foreground">{artwork.category}</p>
              <p className="font-medium">{artwork.price}</p>
            </div>

            <div className="flex gap-2 mt-4">
              <Button size="sm" variant="outline" onClick={() => onEdit(artwork)}>
                <Edit className="h-4 w-4" />
              </Button>

              <Button size="sm" variant="outline" onClick={() => toggleAvailability(artwork._id, artwork.available)}>
                <Eye className="h-4 w-4" />
              </Button>

              <Button size="sm" variant="outline" onClick={() => toggleFeatured(artwork._id, artwork.featured)}>
                <Star className="h-4 w-4" />
              </Button>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="sm" variant="outline">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Artwork</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to delete "{artwork.title}"? This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => handleDelete(artwork._id, artwork.title)}>
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
