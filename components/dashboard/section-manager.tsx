"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Plus, Trash2, GripVertical } from "lucide-react"
import { updateWebsite } from "@/lib/api"
import { AxiosError } from 'axios'
import { ApiError, WebsiteConfig, Section } from "@/lib/types"


// interface Section {
//   id: string;
//   websiteId: string;
//   type: "hero" | "about" | "services" | "contact" | "gallery" | "testimonials" | "custom";
//   customName?: string;
//   title: string;
//   content: string;
//   visible?: boolean;
//   order: number;
//   createdAt: string;
// }

// interface WebsiteConfig {
//   id: string;
//   name: string;
//   domain?: string;
//   createdAt: string;
//   updatedAt?: string;
//   ownerId?: string;
//   sections?: Section[];
//   styles?: { [key: string]: string };
//   content?: {
//     sections: Section[];
//   };
// }

interface SectionManagerProps {
  website: WebsiteConfig;
  onSectionsChange: (sections: Section[]) => void;
}

export function SectionManager({ website, onSectionsChange }: SectionManagerProps) {
  const [newSectionType, setNewSectionType] = useState<string>("custom")
  const [newSectionName, setNewSectionName] = useState("")

  const sectionTypes = [
    { value: "hero", label: "Hero Section" },
    { value: "about", label: "About Section" },
    { value: "services", label: "Services Section" },
    { value: "contact", label: "Contact Section" },
    { value: "gallery", label: "Gallery Section" },
    { value: "testimonials", label: "Testimonials Section" },
    { value: "custom", label: "Custom Section" },
  ]

  const addSection = async () => {
    if (newSectionType === "custom" && !newSectionName.trim()) {
      alert("Please enter a name for your custom section")
      return
    }

    const newSection: Section = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      websiteId: website.id,
      type: newSectionType as Section["type"],
      customName: newSectionType === "custom" ? newSectionName : undefined,
      title: newSectionType === "custom" ? newSectionName : newSectionType.charAt(0).toUpperCase() + newSectionType.slice(1),
      content: "Add your content here...",
      visible: true,
      order: website.content?.sections?.length || 0,
      createdAt: new Date().toISOString(),
    }

    const updatedSections = [...(website.content?.sections || []), newSection].sort((a, b) => a.order - b.order)
    try {
      await updateWebsite(website.id, { content: { sections: updatedSections } })
      onSectionsChange(updatedSections)
    } catch (err: unknown) {
        const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error || (err as AxiosError<ApiError>)?.response?.data?.message 
      
    }

    setNewSectionType("custom")
    setNewSectionName("")
  }

  const removeSection = async (sectionId: string) => {
    if (confirm("Are you sure you want to remove this section?")) {
      const updatedSections = website.content?.sections?.filter((s) => s.id !== sectionId) || []
      try {
        await updateWebsite(website.id, { content: { sections: updatedSections } })
        onSectionsChange(updatedSections)
      } catch (err: unknown) {
          const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error || (err as AxiosError<ApiError>)?.response?.data?.message 
        
      }
    }
  }

  const moveSection = async (sectionId: string, direction: "up" | "down") => {
    const sections = [...(website.content?.sections || [])].sort((a, b) => a.order - b.order)
    const currentIndex = sections.findIndex((s) => s.id === sectionId)

    if (currentIndex === -1) return

    const newIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1
    if (newIndex < 0 || newIndex >= sections.length) return

    const temp = sections[currentIndex]
    sections[currentIndex] = sections[newIndex]
    sections[newIndex] = temp

    const updatedSections = sections.map((section, index) => ({
      ...section,
      order: index,
    }))
    try {
      await updateWebsite(website.id, { content: { sections: updatedSections } })
      onSectionsChange(updatedSections)
    } catch (err: unknown) {
        const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error 
    }
  }

  const getSectionDisplayName = (section: Section) => {
    if (section.type === "custom" && section.customName) {
      return section.customName
    }
    return section.type.charAt(0).toUpperCase() + section.type.slice(1)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Section Management</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
          <h4 className="font-medium">Add New Section</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Section Type</Label>
              <Select value={newSectionType} onValueChange={setNewSectionType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sectionTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {newSectionType === "custom" && (
              <div className="space-y-2">
                <Label>Custom Section Name</Label>
                <Input
                  value={newSectionName}
                  onChange={(e) => setNewSectionName(e.target.value)}
                  placeholder="e.g., Team, Portfolio, FAQ"
                />
              </div>
            )}
            <div className="flex items-end">
              <Button onClick={addSection} className="w-full">
                <Plus className="h-4 w-4 mr-2" />
                Add Section
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-medium">Current Sections</h4>
          {website.content?.sections
            ?.sort((a, b) => a.order - b.order)
            .map((section, index) => (
              <div key={section.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <GripVertical className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <span className="font-medium">{getSectionDisplayName(section)}</span>
                    {section.type === "custom" && (
                      <Badge variant="secondary" className="ml-2">
                        Custom
                      </Badge>
                    )}
                  </div>
                  {!section.visible && <Badge variant="outline">Hidden</Badge>}
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => moveSection(section.id, "up")}
                    disabled={index === 0}
                  >
                    ↑
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => moveSection(section.id, "down")}
                    disabled={index === (website.content?.sections?.length||0) - 1}
                  >
                    ↓
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => removeSection(section.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}