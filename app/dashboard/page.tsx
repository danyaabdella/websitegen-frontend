"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { WebsiteCard } from "@/components/dashboard/website-card"
import { CreateWebsiteDialog } from "@/components/dashboard/create-website-dialog"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { getCurrentUser,getWebsites, deleteWebsite } from "@/lib/api"
import { AxiosError } from 'axios'

interface User {
  id: string;
  fullname: string;
  email: string;
  role: string;
  createdAt: string;
}
interface Section {
  id: string;
  websiteId: string;
  name: string;
  position: number;
  visible?: boolean;
  createdAt: string;
}

interface Website {
  id: string;
  name: string;
  domain?: string;
  createdAt: string;
  ownerId?: string; // Optional, depending on backend response
  sections?: Section[];
  styles?: { [key: string]: string };
}
interface WebsiteCardProps {
  website: Website;
  onDelete: (id: string) => void;
  userRole: "owner" | "developer";
}

interface ApiError {
  error?: string;
}

export default function DashboardPage() {
  const [websites, setWebsites] = useState<Website[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [userLoading, setUserLoading] = useState(true)
  const [websitesLoading, setWebsitesLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load current user on mount
  useEffect(() => {
    const loadUser = async () => {
      setUserLoading(true)
      setError(null)
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser)
        console.log(`[2025-09-04T20:14:00.000Z] User loaded:`, currentUser)
      } catch (err: unknown) {
        const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error || "Failed to load user"
        setError(errorMessage)
        console.error(`[2025-09-04T20:14:00.000Z] User load error:`, errorMessage)
      } finally {
        setUserLoading(false)
      }
    }
    loadUser()
  }, [])


  useEffect(() => {
    if (user) {
      const loadWebsites = async () => {
        setWebsitesLoading(true)
        setError(null)
        try {
          const allWebsites = await getWebsites()
          console.log(`[2025-09-04T20:14:00.000Z] Websites response:`, allWebsites)
          const userWebsites = user.role === "developer"
            ? allWebsites
            : allWebsites.filter((w: Website) => w.ownerId === user.id)
          setWebsites(userWebsites)
        } catch (err: unknown) {
          const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error || "Failed to load websites"
          setError(errorMessage)
          console.error(`[2025-09-04T20:14:00.000Z] Websites load error:`, errorMessage)
        } finally {
          setWebsitesLoading(false)
        }
      }
      loadWebsites()
    }
  }, [user])

  const handleDeleteWebsite = async (id: string) => {
    try {
      await deleteWebsite(id)
      if (user) {
        const allWebsites = await getWebsites()
        const userWebsites = user.role === "developer"
          ? allWebsites
          : allWebsites.filter((w: Website) => w.ownerId === user.id)
        setWebsites(userWebsites)
      }
    } catch (err: unknown) {
      const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error || "Failed to delete website"
      setError(errorMessage)
    }
  }
  const getUserRole = (): 'owner' | 'developer' => {
    return user?.role === 'developer' ? 'developer' : 'owner';
  }

  if (userLoading) {
    return <DashboardLayout>Loading user data...</DashboardLayout>
  }


  if (error) {
    return (
      <DashboardLayout>
        <Card>
          <CardHeader>
            <CardTitle>Error</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent>
            <button onClick={() => window.location.reload()} className="text-blue-500 underline">
              Retry
            </button>
          </CardContent>
        </Card>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Websites</h1>
            <p className="text-muted-foreground">
              {user?.role === "developer"
                ? "Create and manage websites for your clients."
                : "Manage the content and appearance of your assigned websites."}
            </p>
          </div>
          {user?.role === "developer" && (
          <CreateWebsiteDialog onWebsiteCreated={async () => {
            if (user) {
              const allWebsites = await getWebsites()
              const userWebsites = user.role === "developer"
                ? allWebsites
                : allWebsites.filter((w: Website) => w.ownerId === user.id)
              setWebsites(userWebsites)
            }
          }} />
        )}
        </div>

        {websitesLoading ? (
          <Card>
            <CardHeader>
              <CardTitle>Loading Websites...</CardTitle>
              <CardDescription>Fetching your websites, please wait.</CardDescription>
            </CardHeader>
          </Card>
        ) : websites.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No websites yet</CardTitle>
              <CardDescription>
                {user?.role === "developer"
                  ? "Create your first website to get started with the website generator."
                  : "No websites have been assigned to you yet. Contact a developer to get access to manage websites."}
              </CardDescription>
            </CardHeader>
            <CardContent>{/* Placeholder for additional content if needed */}</CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((website) => (
              <WebsiteCard
                key={website.id}
                website={website}
                onDelete={handleDeleteWebsite}
                userRole={getUserRole()}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
