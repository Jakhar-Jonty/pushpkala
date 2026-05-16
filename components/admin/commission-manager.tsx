"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CommissionForm } from "@/components/admin/commission-form"
import { MessageCircle, Mail, Calendar, DollarSign } from "lucide-react"

// Mock commission data
const mockCommissions = [
  {
    id: 1,
    clientName: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+91 98765 43210",
    type: "Portrait",
    description: "Family portrait with 4 members, oil painting style",
    budget: "₹25,000",
    deadline: "2024-02-15",
    status: "pending",
    createdAt: "2024-01-10",
  },
  {
    id: 2,
    clientName: "Raj Patel",
    email: "raj@example.com",
    phone: "+91 87654 32109",
    type: "Landscape",
    description: "Mountain landscape from a photo, watercolor medium",
    budget: "₹15,000",
    deadline: "2024-02-28",
    status: "in-progress",
    createdAt: "2024-01-08",
  },
]

export function CommissionManager() {
  const [commissions, setCommissions] = useState(mockCommissions)
  const [showForm, setShowForm] = useState(false)

  const updateStatus = (id: number, status: string) => {
    setCommissions(commissions.map((commission) => (commission.id === id ? { ...commission, status } : commission)))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "default"
      case "in-progress":
        return "secondary"
      case "completed":
        return "outline"
      case "cancelled":
        return "destructive"
      default:
        return "default"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Commission Management</h2>
        <Button onClick={() => setShowForm(true)}>Add Commission Request</Button>
      </div>

      <Tabs defaultValue="requests" className="space-y-4">
        <TabsList>
          <TabsTrigger value="requests">Commission Requests</TabsTrigger>
          <TabsTrigger value="form">Public Form</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-4">
          {commissions.map((commission) => (
            <Card key={commission.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{commission.clientName}</CardTitle>
                    <p className="text-muted-foreground">{commission.type} Commission</p>
                  </div>
                  <Badge variant={getStatusColor(commission.status)}>{commission.status}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm">{commission.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    <span>{commission.budget}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>{commission.deadline}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span>{commission.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-muted-foreground" />
                    <span>{commission.phone}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" onClick={() => updateStatus(commission.id, "in-progress")}>
                    Start Work
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => updateStatus(commission.id, "completed")}>
                    Mark Complete
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      window.open(
                        `https://wa.me/${commission.phone.replace(/\D/g, "")}?text=Hi ${commission.clientName}, regarding your ${commission.type} commission...`,
                      )
                    }
                  >
                    <MessageCircle className="h-4 w-4 mr-1" />
                    WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="form">
          <CommissionForm />
        </TabsContent>
      </Tabs>
    </div>
  )
}
