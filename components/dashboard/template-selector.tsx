"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getTemplates } from "@/lib/api"
import { Eye, Check } from "lucide-react"
import { AxiosError } from 'axios'
import { Template, ApiError, TemplateCategory } from "@/lib/types"



interface TemplateSelectorProps {
  selectedTemplate: Template | null;
  onTemplateSelect: (template: Template) => void;
}

export function TemplateSelector({ selectedTemplate, onTemplateSelect }: TemplateSelectorProps) {
  const [templates, setTemplates] = useState<Template[]>([])
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>("all") // Changed to string | undefined
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTemplates = async () => {
      setLoading(true)
      setError(null)
      try {
        const categoryParam = selectedCategory === "all" ? null : selectedCategory;
        const data = await getTemplates(categoryParam);
        setTemplates(data);
      } catch (err: unknown) {
        const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error || "Failed to load templates"
        setError(errorMessage)
      } finally {
        setLoading(false)
      }
    }
    fetchTemplates()
  }, [selectedCategory])

  const categories = [
    { id: "all", name: "All Templates" },
    { id: "business", name: "Business" },
    { id: "portfolio", name: "Portfolio" },
    { id: "restaurant", name: "Restaurant" },
    { id: "agency", name: "Agency" },
  ]

  const filteredTemplates = selectedCategory === "all" ? templates : templates.filter((t) => t.category === selectedCategory)

  if (loading) return <div>Loading templates...</div>
  if (error) return <div className="text-red-500">{error}</div>

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <Card
            key={template.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedTemplate?.id === template.id ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => onTemplateSelect(template)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{template.name}</CardTitle>
                  <CardDescription className="text-sm">{template.description}</CardDescription>
                </div>
                {selectedTemplate?.id === template.id && (
                  <div className="bg-primary text-primary-foreground rounded-full p-1">
                    <Check className="h-4 w-4" />
                  </div>
                )}
              </div>
              <Badge variant="secondary" className="w-fit capitalize">
                {template.category}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                <img
                  src={template.thumbnail || "/placeholder.svg"}
                  alt={`${template.name} template`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = "/template-placeholder.jpg"
                  }}
                />
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm text-muted-foreground">Colors:</span>
                <div
                  className="w-4 h-4 rounded-full border"
                  style={{ backgroundColor: template.styles?.primaryColor }}
                />
                <div
                  className="w-4 h-4 rounded-full border"
                  style={{ backgroundColor: template.styles?.secondaryColor }}
                />
                <span className="text-xs text-muted-foreground ml-2">{template.styles?.fontFamily}</span>
              </div>

              <Button
                variant={selectedTemplate?.id === template.id ? "default" : "outline"}
                size="sm"
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation()
                  onTemplateSelect(template)
                }}
              >
                {selectedTemplate?.id === template.id ? (
                  <>
                    <Check className="h-4 w-4 mr-2" />
                    Selected
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4 mr-2" />
                    Select Template
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}