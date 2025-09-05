"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StyleCustomizer } from "@/components/dashboard/style-customizer"
import { Button } from "@/components/ui/button"
import { getWebsiteById, saveWebsite, getCurrentUser, type WebsiteConfig } from "@/lib/storage"
import { ArrowLeft, Eye } from "lucide-react"

export default function StylesPage() {
  const params = useParams()
  const router = useRouter()
  const [website, setWebsite] = useState<WebsiteConfig | null>(null)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser || currentUser.role !== "developer") {
      router.push("/dashboard")
      return
    }

    setUser(currentUser)

    if (params.id) {
      const foundWebsite = getWebsiteById(params.id as string)
      setWebsite(foundWebsite)
    }
  }, [params.id, router])

  const handleStyleChange = (newStyles: WebsiteConfig["styles"]) => {
    if (website) {
      setWebsite({
        ...website,
        styles: newStyles,
      })
    }
  }

  const handleSave = () => {
    if (website) {
      saveWebsite(website)
      alert("Style changes saved successfully!")
    }
  }

  if (!website || !user) {
    return (
      <DashboardLayout>
        <div>Loading...</div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Customize Styles</h1>
              <p className="text-muted-foreground">{website.name}</p>
            </div>
          </div>
          <Button variant="outline" onClick={() => router.push(`/preview/${website.id}`)}>
            <Eye className="h-4 w-4 mr-2" />
            Preview Changes
          </Button>
        </div>

        <StyleCustomizer website={website} onStyleChange={handleStyleChange} onSave={handleSave} />
      </div>
    </DashboardLayout>
  )
}
