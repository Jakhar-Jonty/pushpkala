"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Send, MessageCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function CommissionRequestForm() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [deadline, setDeadline] = useState<Date>()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    description: "",
    budget: "",
    size: "",
    medium: "",
  })

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const submissionData = {
        ...formData,
        deadline: deadline ? deadline.toISOString() : "",
      }

      const response = await fetch("/api/commissions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit commission request")
      }

      toast({
        title: "Commission Request Sent!",
        description: data.message,
      })

      setIsSubmitted(true)
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send request. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleWhatsAppInquiry = () => {
    const message = encodeURIComponent(
      `Hi Pushpa! I'm interested in commissioning a ${formData.type || "custom artwork"}. Here are the details:\n\n` +
        `Type: ${formData.type}\n` +
        `Description: ${formData.description}\n` +
        `Budget: ${formData.budget}\n` +
        `Size: ${formData.size}\n` +
        `Medium: ${formData.medium}\n\n` +
        `Please let me know if you can help with this project!`,
    )

    window.open(`https://wa.me/918397046569?text=${message}`, "_blank")
  }

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Send className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="text-2xl font-semibold mb-4">Request Sent Successfully!</h3>
          <p className="text-muted-foreground mb-6">
            Thank you for your commission request. I'll review your details and get back to you within 24 hours with a
            quote and timeline.
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => setIsSubmitted(false)}>Submit Another Request</Button>
            <Button variant="outline" onClick={handleWhatsAppInquiry}>
              <MessageCircle className="mr-2 h-4 w-4" />
              Continue on WhatsApp
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Commission Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <Label htmlFor="type">Commission Type *</Label>
                <Select value={formData.type} onValueChange={(value) => handleSelectChange("type", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select commission type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="portrait">Portrait</SelectItem>
                    <SelectItem value="landscape">Landscape</SelectItem>
                    <SelectItem value="pet-portrait">Pet Portrait</SelectItem>
                    <SelectItem value="family-portrait">Family Portrait</SelectItem>
                    <SelectItem value="abstract">Abstract Art</SelectItem>
                    <SelectItem value="custom">Custom Design</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Project Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your vision, style preferences, colors, mood, reference images, etc."
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="budget">Budget Range</Label>
                  <Select value={formData.budget} onValueChange={(value) => handleSelectChange("budget", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5000-10000">₹5,000 - ₹10,000</SelectItem>
                      <SelectItem value="10000-20000">₹10,000 - ₹20,000</SelectItem>
                      <SelectItem value="20000-35000">₹20,000 - ₹35,000</SelectItem>
                      <SelectItem value="35000+">₹35,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="size">Size</Label>
                  <Select value={formData.size} onValueChange={(value) => handleSelectChange("size", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12x16">12" x 16"</SelectItem>
                      <SelectItem value="16x20">16" x 20"</SelectItem>
                      <SelectItem value="18x24">18" x 24"</SelectItem>
                      <SelectItem value="24x30">24" x 30"</SelectItem>
                      <SelectItem value="custom">Custom Size</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="medium">Preferred Medium</Label>
                  <Select value={formData.medium} onValueChange={(value) => handleSelectChange("medium", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select medium" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="oil">Oil Painting</SelectItem>
                      <SelectItem value="watercolor">Watercolor</SelectItem>
                      <SelectItem value="acrylic">Acrylic</SelectItem>
                      <SelectItem value="pencil">Pencil Sketch</SelectItem>
                      <SelectItem value="digital">Digital Art</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Preferred Deadline</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {deadline ? formatDate(deadline) : "Select deadline (optional)"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={deadline}
                      onSelect={setDeadline}
                      disabled={(date) => date < new Date()}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  "Sending Request..."
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Commission Request
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Contact</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Prefer to discuss your project directly? Get in touch via WhatsApp for immediate response.
            </p>
            <Button onClick={handleWhatsAppInquiry} className="w-full">
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp Inquiry
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Commission Process</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <h4 className="font-medium">1. Initial Discussion</h4>
              <p className="text-muted-foreground">We'll discuss your vision, requirements, and timeline.</p>
            </div>
            <div>
              <h4 className="font-medium">2. Quote & Agreement</h4>
              <p className="text-muted-foreground">I'll provide a detailed quote and project timeline.</p>
            </div>
            <div>
              <h4 className="font-medium">3. Creation Process</h4>
              <p className="text-muted-foreground">Regular updates and progress photos throughout the creation.</p>
            </div>
            <div>
              <h4 className="font-medium">4. Final Delivery</h4>
              <p className="text-muted-foreground">Professional packaging and secure delivery of your artwork.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pricing Guide</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span>Portrait (16" x 20")</span>
              <span className="font-medium">₹15,000+</span>
            </div>
            <div className="flex justify-between">
              <span>Landscape (18" x 24")</span>
              <span className="font-medium">₹12,000+</span>
            </div>
            <div className="flex justify-between">
              <span>Pet Portrait (12" x 16")</span>
              <span className="font-medium">₹10,000+</span>
            </div>
            <div className="flex justify-between">
              <span>Custom Design</span>
              <span className="font-medium">Quote based</span>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              *Prices vary based on complexity, size, and medium. Final quote provided after consultation.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
