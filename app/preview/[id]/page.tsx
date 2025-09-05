"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { getWebsiteById, type WebsiteConfig } from "@/lib/storage"
import { DynamicWebsiteRenderer } from "@/components/renderer/dynamic-website-renderer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Edit } from "lucide-react"
import Link from "next/link"

export default function PreviewPage() {
  const params = useParams()
  const [website, setWebsite] = useState<WebsiteConfig | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      const foundWebsite = getWebsiteById(params.id as string)
      setWebsite(foundWebsite)
      setLoading(false)
    }
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading website preview...</p>
        </div>
      </div>
    )
  }

  if (!website) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Website Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The website you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/dashboard">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Preview Header */}
      <div className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/dashboard">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Dashboard
            </Button>
          </Link>
          <div>
            <h1 className="font-semibold text-foreground">Preview: {website.name}</h1>
            <p className="text-sm text-muted-foreground">{website.domain}</p>
          </div>
        </div>
        <Link href={`/dashboard/websites/${website.id}/edit`}>
          <Button size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit Website
          </Button>
        </Link>
      </div>

      {/* Website Content */}
      <DynamicWebsiteRenderer website={website} />
    </div>
  )
}
