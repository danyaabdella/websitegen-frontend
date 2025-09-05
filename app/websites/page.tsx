"use client"

import { useState, useEffect } from "react"
import { getWebsites, type WebsiteConfig } from "@/lib/storage"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, Eye, Calendar } from "lucide-react"
import Link from "next/link"

export default function PublicWebsitesPage() {
  const [websites, setWebsites] = useState<WebsiteConfig[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get all websites for public browsing
    const allWebsites = getWebsites()
    setWebsites(allWebsites)
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading websites...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-primary mb-4">Website Gallery</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore websites created with our website generator platform. See what's possible with our dynamic
              customization tools.
            </p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {websites.length === 0 ? (
          <div className="text-center py-16">
            <Globe className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-foreground mb-4">No Websites Yet</h2>
            <p className="text-muted-foreground mb-6">Be the first to create a website with our platform!</p>
            <Link href="/">
              <Button>Get Started</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((website) => (
              <Card key={website.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Globe className="h-5 w-5 text-primary" />
                        {website.name}
                      </CardTitle>
                      <CardDescription>{website.domain}</CardDescription>
                    </div>
                    <Badge variant="secondary">
                      {website.content.sections.filter((s) => s.visible).length} sections
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Website Preview Thumbnail */}
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <Globe className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Website Preview</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <Link href={`/preview/${website.id}`} className="flex-1">
                        <Button variant="outline" size="sm" className="w-full bg-transparent">
                          <Eye className="h-4 w-4 mr-2" />
                          View Site
                        </Button>
                      </Link>
                      <Link href={`/site/${website.domain}`} className="flex-1">
                        <Button size="sm" className="w-full">
                          <Globe className="h-4 w-4 mr-2" />
                          Visit Live
                        </Button>
                      </Link>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>Updated {new Date(website.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-muted-foreground">
              Powered by{" "}
              <Link href="/" className="text-primary hover:underline">
                Website Generator Platform
              </Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
