"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { getWebsites, type WebsiteConfig } from "@/lib/storage"
import { DynamicWebsiteRenderer } from "@/components/renderer/dynamic-website-renderer"

export default function PublicSitePage() {
  const params = useParams()
  const [website, setWebsite] = useState<WebsiteConfig | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.domain) {
      // Find website by domain
      const websites = getWebsites()
      const foundWebsite = websites.find((w) => w.domain === params.domain)
      setWebsite(foundWebsite || null)
      setLoading(false)
    }
  }, [params.domain])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading website...</p>
        </div>
      </div>
    )
  }

  if (!website) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-6xl mb-6">🌐</div>
          <h1 className="text-3xl font-bold text-foreground mb-4">Website Not Found</h1>
          <p className="text-muted-foreground mb-6">The website "{params.domain}" doesn't exist or is not available.</p>
          <p className="text-sm text-muted-foreground">
            If you're the owner of this domain, please check your website configuration in the dashboard.
          </p>
        </div>
      </div>
    )
  }

  return <DynamicWebsiteRenderer website={website} />
}
