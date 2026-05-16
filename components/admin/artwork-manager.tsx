"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArtworkForm } from "@/components/admin/artwork-form"
import { ArtworkList } from "@/components/admin/artwork-list"
import { Plus } from "lucide-react"

export function ArtworkManager() {
  const [showForm, setShowForm] = useState(false)
  const [editingArtwork, setEditingArtwork] = useState<any>(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleEdit = (artwork: any) => {
    setEditingArtwork(artwork)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingArtwork(null)
  }

  const handleSave = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Artwork Management</h2>
        <Button onClick={() => setShowForm(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add New Artwork
        </Button>
      </div>

      {showForm ? (
        <ArtworkForm artwork={editingArtwork} onClose={handleCloseForm} onSave={handleSave} />
      ) : (
        <ArtworkList onEdit={handleEdit} refreshTrigger={refreshTrigger} />
      )}
    </div>
  )
}
