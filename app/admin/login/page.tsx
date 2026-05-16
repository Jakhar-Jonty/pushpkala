import { LoginForm } from "@/components/admin/login-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Admin Login - PushpKala.art",
  robots: "noindex, nofollow",
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-playfair text-3xl font-bold">Admin Access</h1>
          <p className="text-muted-foreground mt-2">Sign in to manage your artwork portfolio</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
