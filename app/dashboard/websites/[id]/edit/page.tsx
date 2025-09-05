"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { getWebsiteById, saveWebsite, getCurrentUser, type WebsiteConfig, type Section, type User } from "@/lib/storage"
import { ArrowLeft, Save, Eye, EyeOff } from "lucide-react"
import { SectionManager } from "@/components/dashboard/section-manager"

export default function EditWebsitePage() {
  const params = useParams()
  const router = useRouter()
  const [website, setWebsite] = useState<WebsiteConfig | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  useEffect(() => {
    const user = getCurrentUser()
    setCurrentUser(user)

    if (params.id) {
      const foundWebsite = getWebsiteById(params.id as string)
      if (foundWebsite && user) {
        if (user.role === "owner" && foundWebsite.ownerId !== user.id) {
          router.push("/dashboard")
          return
        }
        setWebsite(foundWebsite)
      }
    }
  }, [params.id, router])

  const handleSave = async () => {
    if (!website) return

    setIsSaving(true)
    saveWebsite(website)
    setIsSaving(false)

    alert("Website saved successfully!")
  }

  const updateSection = (sectionId: string, updates: Partial<Section>) => {
    if (!website) return

    setWebsite({
      ...website,
      content: {
        ...website.content,
        sections: website.content.sections.map((section) =>
          section.id === sectionId ? { ...section, ...updates } : section,
        ),
      },
    })
  }

  const toggleSectionVisibility = (sectionId: string) => {
    if (!website) return

    const section = website.content.sections.find((s) => s.id === sectionId)
    if (section) {
      updateSection(sectionId, { visible: !section.visible })
    }
  }

  const handleSectionsChange = (sections: Section[]) => {
    if (!website) return

    setWebsite({
      ...website,
      content: {
        ...website.content,
        sections,
      },
    })
  }

  const getSectionDisplayName = (section: Section) => {
    if (section.type === "custom" && section.customName) {
      return section.customName
    }
    return section.type.charAt(0).toUpperCase() + section.type.slice(1)
  }

  if (!website || !currentUser) {
    return (
      <DashboardLayout>
        <div>Website not found or access denied</div>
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
              <h1 className="text-3xl font-bold text-foreground">Edit Website</h1>
              <p className="text-muted-foreground">{website.name}</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => router.push(`/preview/${website.id}`)}>
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button onClick={handleSave} disabled={isSaving}>
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </div>

        {currentUser.role === "developer" && (
          <SectionManager website={website} onSectionsChange={handleSectionsChange} />
        )}

        <div className="space-y-6">
          {website.content.sections
            .sort((a, b) => a.order - b.order)
            .map((section) => (
              <Card key={section.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="capitalize">{getSectionDisplayName(section)} Section</CardTitle>
                    <div className="flex items-center space-x-2">
                      <Label htmlFor={`visible-${section.id}`} className="text-sm">
                        {section.visible ? "Visible" : "Hidden"}
                      </Label>
                      {section.visible ? (
                        <Eye className="h-4 w-4 text-green-600" />
                      ) : (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      )}
                      <Switch
                        id={`visible-${section.id}`}
                        checked={section.visible}
                        onCheckedChange={() => toggleSectionVisibility(section.id)}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor={`title-${section.id}`}>Section Title</Label>
                    <Input
                      id={`title-${section.id}`}
                      value={section.title}
                      onChange={(e) => updateSection(section.id, { title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`content-${section.id}`}>Content</Label>
                    <Textarea
                      id={`content-${section.id}`}
                      value={section.content}
                      onChange={(e) => updateSection(section.id, { content: e.target.value })}
                      rows={4}
                    />
                  </div>
                  {(section.type === "hero" || section.type === "about" || section.type === "gallery") && (
                    <div className="space-y-2">
                      <Label htmlFor={`image-${section.id}`}>Image URL</Label>
                      <Input
                        id={`image-${section.id}`}
                        value={section.imageUrl || ""}
                        onChange={(e) => updateSection(section.id, { imageUrl: e.target.value })}
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
