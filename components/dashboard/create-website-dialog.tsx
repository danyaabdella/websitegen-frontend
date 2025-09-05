"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TemplateSelector } from "./template-selector"
import { createWebsite } from "@/lib/api"
import { Plus, Sparkles } from "lucide-react"
import { AxiosError, AxiosResponse } from 'axios'
import { ApiError, Template } from "@/lib/types" // Import Template from lib/types

interface CreateWebsiteDialogProps {
  onWebsiteCreated: () => void
}

export function CreateWebsiteDialog({ onWebsiteCreated }: CreateWebsiteDialogProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [domain, setDomain] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [activeTab, setActiveTab] = useState("template")
  const [error, setError] = useState<string | null>(null)

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsCreating(true)
    setError(null)

    try {
      if (!selectedTemplate && !name.trim()) {
        setError("Please provide a website name or select a template")
        return
      }

      const data = {
        name,
        domain: domain || undefined,
        templateId: selectedTemplate?.id,
      }

      await createWebsite(data)
      onWebsiteCreated()
      setOpen(false)
      setName("")
      setDomain("")
      setSelectedTemplate(null)
      setActiveTab("template")
    } catch (err: unknown) {
      const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error || (err as AxiosError<ApiError>)?.response?.data?.message || "Failed to create website"
      setError(errorMessage)
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create New Website
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Create New Website
          </DialogTitle>
          <DialogDescription>
            Choose a template to get started quickly, or create a blank website to build from scratch.
          </DialogDescription>
        </DialogHeader>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="template">Choose Template</TabsTrigger>
            <TabsTrigger value="details">Website Details</TabsTrigger>
          </TabsList>

          <TabsContent value="template" className="space-y-4">
            <div className="text-center py-4">
              <h3 className="text-lg font-semibold mb-2">Select a Template</h3>
              <p className="text-muted-foreground">
                Choose from our professionally designed templates to get started quickly
              </p>
            </div>
            <TemplateSelector selectedTemplate={selectedTemplate} onTemplateSelect={setSelectedTemplate} />
            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setSelectedTemplate(null)}>
                Create Blank Website
              </Button>
              <Button onClick={() => setActiveTab("details")} disabled={!selectedTemplate && activeTab === "template"}>
                Continue
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="details" className="space-y-4">
            <div className="text-center py-4">
              <h3 className="text-lg font-semibold mb-2">Website Details</h3>
              <p className="text-muted-foreground">Enter your website name and domain</p>
              {selectedTemplate && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm">
                    <strong>Selected Template:</strong> {selectedTemplate.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{selectedTemplate.description}</p>
                </div>
              )}
            </div>

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="website-name">Website Name</Label>
                <Input
                  id="website-name"
                  placeholder="My Awesome Website"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website-domain">Domain</Label>
                <Input
                  id="website-domain"
                  placeholder="myawesomewebsite.com"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                />
              </div>
              <div className="flex justify-between space-x-2">
                <Button type="button" variant="outline" onClick={() => setActiveTab("template")}>
                  Back to Templates
                </Button>
                <div className="space-x-2">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isCreating}>
                    {isCreating ? "Creating..." : "Create Website"}
                  </Button>
                </div>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}