"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Save, Upload, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"

export function ContentEditor() {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [isUploadingHome, setIsUploadingHome] = useState(false)
  const [isUploadingAbout, setIsUploadingAbout] = useState(false)

  const [settings, setSettings] = useState({
    artistPhotoHome: "",
    artistPhotoAbout: "",
    heroTitle: "",
    heroSubtitle: "",
    heroDescription: "",
    aboutTitle: "",
    aboutSubtitle: "",
    aboutBio: "",
    aboutPhilosophy: "",
    instagramUrl: "",
    whatsappNumber: "",
  })

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) {
          setSettings(data)
        }
        setIsLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setIsLoading(false)
        toast({ title: "Error", description: "Failed to load settings", variant: "destructive" })
      })
  }, [toast])

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      })
      
      if (!response.ok) throw new Error("Failed to save settings")
      
      toast({
        title: "Content Updated",
        description: "Your changes have been saved successfully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save content. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, targetField: "artistPhotoHome" | "artistPhotoAbout") => {
    const file = e.target.files?.[0]
    if (!file) return

    const setUploading = targetField === "artistPhotoHome" ? setIsUploadingHome : setIsUploadingAbout
    setUploading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) throw new Error(data.error || "Upload failed")

      setSettings((prev) => ({ ...prev, [targetField]: data.url }))
      
      toast({
        title: "Image Uploaded",
        description: "Image has been uploaded successfully.",
      })
    } catch (error) {
      toast({
        title: "Upload Error",
        description: error instanceof Error ? error.message : "Failed to upload image.",
        variant: "destructive",
      })
    } finally {
      setUploading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setSettings((prev) => ({ ...prev, [name]: value }))
  }

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Content Management</h2>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? "Saving..." : <><Save className="mr-2 h-4 w-4" /> Save All Changes</>}
        </Button>
      </div>

      <Tabs defaultValue="hero" className="space-y-4">
        <TabsList>
          <TabsTrigger value="hero">Home / Hero</TabsTrigger>
          <TabsTrigger value="about">About Page</TabsTrigger>
          <TabsTrigger value="social">Links & Contact</TabsTrigger>
        </TabsList>

        <TabsContent value="hero" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Hero Section Text</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Main Title</Label>
                <Input name="heroTitle" value={settings.heroTitle} onChange={handleInputChange} />
              </div>
              <div>
                <Label>Subtitle</Label>
                <Input name="heroSubtitle" value={settings.heroSubtitle} onChange={handleInputChange} />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea name="heroDescription" rows={3} value={settings.heroDescription} onChange={handleInputChange} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Home Page Artist Image</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {settings.artistPhotoHome && (
                <div className="relative w-48 h-48 rounded-2xl overflow-hidden border">
                  <Image src={settings.artistPhotoHome} alt="Home Artist" fill className="object-cover" />
                </div>
              )}
              <div className="flex items-center gap-4">
                <Input id="img-home" type="file" accept="image/*" onChange={(e) => handleImageUpload(e, "artistPhotoHome")} disabled={isUploadingHome} className="hidden" />
                <Button type="button" variant="outline" onClick={() => document.getElementById("img-home")?.click()} disabled={isUploadingHome}>
                  {isUploadingHome ? "Uploading..." : <><Upload className="mr-2 h-4 w-4" /> Upload Home Image</>}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="about" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>About Page Text</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Page Title</Label>
                <Input name="aboutTitle" value={settings.aboutTitle} onChange={handleInputChange} />
              </div>
              <div>
                <Label>Subtitle / Quote</Label>
                <Input name="aboutSubtitle" value={settings.aboutSubtitle} onChange={handleInputChange} />
              </div>
              <div>
                <Label>Biography</Label>
                <Textarea name="aboutBio" rows={8} value={settings.aboutBio} onChange={handleInputChange} />
              </div>
              <div>
                <Label>Artistic Philosophy</Label>
                <Textarea name="aboutPhilosophy" rows={5} value={settings.aboutPhilosophy} onChange={handleInputChange} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>About Page Image</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {settings.artistPhotoAbout && (
                <div className="relative w-48 h-64 rounded-2xl overflow-hidden border">
                  <Image src={settings.artistPhotoAbout} alt="About Artist" fill className="object-cover" />
                </div>
              )}
              <div className="flex items-center gap-4">
                <Input id="img-about" type="file" accept="image/*" onChange={(e) => handleImageUpload(e, "artistPhotoAbout")} disabled={isUploadingAbout} className="hidden" />
                <Button type="button" variant="outline" onClick={() => document.getElementById("img-about")?.click()} disabled={isUploadingAbout}>
                  {isUploadingAbout ? "Uploading..." : <><Upload className="mr-2 h-4 w-4" /> Upload About Image</>}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social">
          <Card>
            <CardHeader>
              <CardTitle>Social Media & Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Instagram URL</Label>
                <Input name="instagramUrl" value={settings.instagramUrl} onChange={handleInputChange} placeholder="https://www.instagram.com/pushpkla_studio/" />
              </div>
              <div>
                <Label>WhatsApp Number (include country code, no +)</Label>
                <Input name="whatsappNumber" value={settings.whatsappNumber} onChange={handleInputChange} placeholder="918397046569" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  )
}
