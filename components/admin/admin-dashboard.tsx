"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArtworkManager } from "@/components/admin/artwork-manager"
import { ContentEditor } from "@/components/admin/content-editor"
import { CommissionManager } from "@/components/admin/commission-manager"
import { AnalyticsDashboard } from "@/components/admin/analytics-dashboard"
import { InboxManager } from "@/components/admin/inbox-manager"
import { LogOut, Palette, FileText, MessageSquare, BarChart3, Inbox } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export function AdminDashboard() {
  const router = useRouter()
  const { toast } = useToast()
  const [inboxCount, setInboxCount] = useState(0)

  // Fetch unread count on mount
  useEffect(() => {
    fetch("/api/contact?status=new&limit=1")
      .then((r) => r.json())
      .then((d) => setInboxCount(d.newCount || 0))
      .catch(() => {})
  }, [])

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      })

      if (response.ok) {
        toast({
          title: "Logged Out",
          description: "You have been successfully logged out.",
        })
        router.push("/admin/login")
      } else {
        throw new Error("Logout failed")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-background border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="font-playfair text-2xl font-bold text-gradient">Admin Dashboard</h1>
            <Button variant="outline" onClick={handleLogout} className="rounded-full gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="artworks" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 h-auto p-1 rounded-2xl">
            <TabsTrigger value="artworks" className="flex items-center gap-2 rounded-xl py-2.5">
              <Palette className="h-4 w-4" />
              <span className="hidden sm:inline">Artworks</span>
            </TabsTrigger>
            <TabsTrigger value="commissions" className="flex items-center gap-2 rounded-xl py-2.5">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Commissions</span>
            </TabsTrigger>
            <TabsTrigger value="inbox" className="flex items-center gap-2 rounded-xl py-2.5 relative">
              <Inbox className="h-4 w-4" />
              <span className="hidden sm:inline">Inbox</span>
              {inboxCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                  {inboxCount > 9 ? "9+" : inboxCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2 rounded-xl py-2.5">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center gap-2 rounded-xl py-2.5">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Content</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="artworks">
            <ArtworkManager />
          </TabsContent>

          <TabsContent value="commissions">
            <CommissionManager />
          </TabsContent>

          <TabsContent value="inbox">
            <InboxManager />
          </TabsContent>

          <TabsContent value="analytics">
            <AnalyticsDashboard />
          </TabsContent>

          <TabsContent value="content">
            <ContentEditor />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
