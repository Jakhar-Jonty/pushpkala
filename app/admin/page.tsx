import { AdminDashboard } from "@/components/admin/admin-dashboard"
import { AdminAuthGuard } from "@/components/admin/admin-auth-guard"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Dashboard - PushpKala.art",
  robots: "noindex, nofollow",
}

export default function AdminPage() {
  return (
    <AdminAuthGuard>
      <AdminDashboard />
    </AdminAuthGuard>
  )
}
