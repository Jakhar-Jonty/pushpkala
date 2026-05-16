"use client"

import { useState, useEffect, useCallback } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail, MailOpen, CheckCheck, Trash2, RefreshCw, ChevronDown, ChevronUp, Clock, User } from "lucide-react"

interface Message {
  _id: string
  firstName: string
  lastName: string
  email: string
  subject: string
  message: string
  status: "new" | "read" | "replied"
  createdAt: string
}

const statusConfig = {
  new: { label: "New", className: "bg-primary/15 text-primary border-primary/20" },
  read: { label: "Read", className: "bg-muted text-muted-foreground border-border" },
  replied: { label: "Replied", className: "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400" },
}

const filterTabs = ["all", "new", "read", "replied"] as const

export function InboxManager() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState<typeof filterTabs[number]>("all")
  const [newCount, setNewCount] = useState(0)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const fetchMessages = useCallback(async () => {
    setIsLoading(true)
    try {
      const param = activeFilter !== "all" ? `?status=${activeFilter}` : ""
      const res = await fetch(`/api/contact${param}`)
      const data = await res.json()
      setMessages(data.messages || [])
      setNewCount(data.newCount || 0)
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoading(false)
    }
  }, [activeFilter])

  useEffect(() => { fetchMessages() }, [fetchMessages])

  const updateStatus = async (id: string, status: "read" | "replied") => {
    setUpdatingId(id)
    try {
      await fetch(`/api/contact/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })
      setMessages((prev) =>
        prev.map((m) => (m._id === id ? { ...m, status } : m))
      )
      if (status === "read") setNewCount((c) => Math.max(0, c - 1))
    } finally {
      setUpdatingId(null)
    }
  }

  const deleteMessage = async (id: string) => {
    if (!confirm("Delete this message? This cannot be undone.")) return
    setUpdatingId(id)
    try {
      await fetch(`/api/contact/${id}`, { method: "DELETE" })
      const deleted = messages.find((m) => m._id === id)
      setMessages((prev) => prev.filter((m) => m._id !== id))
      if (deleted?.status === "new") setNewCount((c) => Math.max(0, c - 1))
      if (expandedId === id) setExpandedId(null)
    } finally {
      setUpdatingId(null)
    }
  }

  const handleExpand = async (msg: Message) => {
    if (expandedId === msg._id) {
      setExpandedId(null)
      return
    }
    setExpandedId(msg._id)
    // Auto-mark as read when opened
    if (msg.status === "new") {
      await updateStatus(msg._id, "read")
    }
  }

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    const now = new Date()
    const diffMs = now.getTime() - d.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    if (diffDays === 0) return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    if (diffDays === 1) return "Yesterday"
    if (diffDays < 7) return `${diffDays} days ago`
    return d.toLocaleDateString([], { month: "short", day: "numeric" })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-playfair text-2xl font-bold flex items-center gap-3">
            Inbox
            {newCount > 0 && (
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                {newCount}
              </span>
            )}
          </h2>
          <p className="text-muted-foreground text-sm mt-1">Messages from your contact form</p>
        </div>
        <Button variant="outline" size="sm" className="rounded-full gap-2" onClick={fetchMessages}>
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-border pb-3">
        {filterTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${
              activeFilter === tab
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            {tab}
            {tab === "new" && newCount > 0 && (
              <span className="ml-1.5 text-xs opacity-80">({newCount})</span>
            )}
          </button>
        ))}
      </div>

      {/* Messages List */}
      {isLoading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-20 rounded-2xl bg-muted/40 animate-pulse" />
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-flex p-4 rounded-2xl bg-muted/30 mb-4">
            <MailOpen className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="font-cormorant text-xl italic text-muted-foreground">No messages yet</p>
          <p className="text-muted-foreground text-sm mt-1">
            {activeFilter !== "all" ? `No ${activeFilter} messages` : "Messages will appear here when visitors contact you"}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => {
            const isExpanded = expandedId === msg._id
            const isNew = msg.status === "new"
            return (
              <div
                key={msg._id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isNew
                    ? "border-primary/30 bg-primary/5"
                    : "border-border bg-card"
                }`}
              >
                {/* Message Header — always visible */}
                <button
                  className="w-full text-left p-5 flex items-start gap-4"
                  onClick={() => handleExpand(msg)}
                >
                  {/* Icon */}
                  <div className={`mt-0.5 p-2 rounded-xl flex-shrink-0 ${isNew ? "bg-primary/15" : "bg-muted/50"}`}>
                    {isNew
                      ? <Mail className="h-4 w-4 text-primary" />
                      : <MailOpen className="h-4 w-4 text-muted-foreground" />
                    }
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`font-semibold truncate ${isNew ? "text-foreground" : "text-foreground/80"}`}>
                        {msg.firstName} {msg.lastName}
                      </span>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusConfig[msg.status].className}`}>
                          {statusConfig[msg.status].label}
                        </span>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">{formatDate(msg.createdAt)}</span>
                        {isExpanded
                          ? <ChevronUp className="h-4 w-4 text-muted-foreground" />
                          : <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        }
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{msg.email}</p>
                    <p className={`text-sm mt-1 truncate ${isNew ? "font-medium" : ""}`}>{msg.subject}</p>
                  </div>
                </button>

                {/* Expanded content */}
                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-border/50">
                    {/* Metadata */}
                    <div className="flex flex-wrap gap-x-6 gap-y-2 py-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5" />
                        {msg.firstName} {msg.lastName}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5" />
                        <a href={`mailto:${msg.email}`} className="hover:text-primary underline underline-offset-2">
                          {msg.email}
                        </a>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {new Date(msg.createdAt).toLocaleString()}
                      </span>
                    </div>

                    {/* Subject */}
                    <p className="font-semibold text-sm mb-3">Re: {msg.subject}</p>

                    {/* Message body */}
                    <div className="p-4 rounded-xl bg-muted/30 text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                      {msg.message}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      <Button
                        size="sm"
                        className="rounded-full gap-2"
                        asChild
                      >
                        <a href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}>
                          <Mail className="h-3.5 w-3.5" />
                          Reply via Email
                        </a>
                      </Button>

                      {msg.status !== "replied" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-full gap-2"
                          disabled={updatingId === msg._id}
                          onClick={() => updateStatus(msg._id, "replied")}
                        >
                          <CheckCheck className="h-3.5 w-3.5" />
                          Mark as Replied
                        </Button>
                      )}

                      {msg.status === "replied" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-full gap-2"
                          disabled={updatingId === msg._id}
                          onClick={() => updateStatus(msg._id, "read")}
                        >
                          Mark as Unread
                        </Button>
                      )}

                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full gap-2 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20 ml-auto"
                        disabled={updatingId === msg._id}
                        onClick={() => deleteMessage(msg._id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
