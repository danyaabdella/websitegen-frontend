"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Settings, Globe, Palette, LogOut } from "lucide-react"
import { AxiosError } from 'axios'
import { ApiError } from "@/lib/types"

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [user, setUser] = useState<User | null>(null)
  const router = useRouter()

  useEffect(() => {
    const loadUser = async () => {
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser)
      } catch (err: unknown) {
        const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error || (err as AxiosError<ApiError>)?.response?.data?.message || "Failed to load user"
        console.error(`[2025-09-05T21:13:00.000Z] User load error:`, errorMessage)
        router.push("/")
      }
    }
    loadUser()
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("jwt_token")
    router.push("/")
  }

  if (!user) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Globe className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold text-primary">Website Generator</h1>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">
              Welcome, {user.name} ({user.role})
            </span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 border-r border-border bg-card h-[calc(100vh-4rem)]">
          <nav className="p-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start" asChild>
              <a href="/dashboard">
                <Globe className="h-4 w-4 mr-2" />
                My Websites
              </a>
            </Button>
            {user.role === "developer" && (
              <Button variant="ghost" className="w-full justify-start" asChild>
                <a href="/dashboard/templates">
                  <Palette className="h-4 w-4 mr-2" />
                  Templates
                </a>
              </Button>
            )}
            <Button variant="ghost" className="w-full justify-start" asChild>
              <a href="/dashboard/settings">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </a>
            </Button>
          </nav>
        </aside>

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
