"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Palette, Type, Layout } from "lucide-react"
import { updateWebsite } from "@/lib/api"
import { AxiosError } from 'axios'
import { ApiError } from "@/lib/types"
import { WebsiteConfig } from "@/lib/types"

// interface WebsiteConfig {
//   id: string;
//   name: string;
//   domain?: string;
//   createdAt: string;
//   updatedAt?: string;
//   ownerId?: string;
//   sections?: Section[];
//   styles?: {
//     primaryColor: string;
//     secondaryColor: string;
//     fontFamily: string;
//     fontSize: string;
//     backgroundColor: string;
//   };
//   content?: {
//     sections: Section[];
//   };
// }

interface StyleCustomizerProps {
  website: WebsiteConfig;
  onStyleChange: (styles: WebsiteConfig["styles"]) => void;
  onSave: () => void;
}

export function StyleCustomizer({ website, onStyleChange, onSave }: StyleCustomizerProps) {
  const [styles, setStyles] = useState(website.styles || {
    primaryColor: "#1e3a8a",
    secondaryColor: "#3b82f6",
    fontFamily: "Inter",
    fontSize: "16px",
    backgroundColor: "#ffffff",
  })

  const handleStyleUpdate = (key: keyof typeof styles, value: string) => {
    const newStyles = { ...styles, [key]: value }
    setStyles(newStyles)
    onStyleChange(newStyles)
  }

  const fontOptions = [
    { value: "Inter", label: "Inter" },
    { value: "Roboto", label: "Roboto" },
    { value: "Open Sans", label: "Open Sans" },
    { value: "Lato", label: "Lato" },
    { value: "Montserrat", label: "Montserrat" },
    { value: "Poppins", label: "Poppins" },
    { value: "Source Sans Pro", label: "Source Sans Pro" },
  ]

  const fontSizeOptions = [
    { value: "14px", label: "Small (14px)" },
    { value: "16px", label: "Medium (16px)" },
    { value: "18px", label: "Large (18px)" },
    { value: "20px", label: "Extra Large (20px)" },
  ]

  const handleSave = async () => {
    try {
      await updateWebsite(website.id, { styles })
      onSave()
    } catch (err: unknown) {
      const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error || (err as AxiosError<ApiError>)?.response?.data?.message
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Color Scheme
          </CardTitle>
          <CardDescription>Customize the colors used throughout your website</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="primary-color">Primary Color</Label>
              <div className="flex gap-2">
                <Input
                  id="primary-color"
                  type="color"
                  value={styles.primaryColor}
                  onChange={(e) => handleStyleUpdate("primaryColor", e.target.value)}
                  className="w-16 h-10 p-1 border rounded"
                />
                <Input
                  type="text"
                  value={styles.primaryColor}
                  onChange={(e) => handleStyleUpdate("primaryColor", e.target.value)}
                  placeholder="#1e3a8a"
                  className="flex-1"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="secondary-color">Secondary Color</Label>
              <div className="flex gap-2">
                <Input
                  id="secondary-color"
                  type="color"
                  value={styles.secondaryColor}
                  onChange={(e) => handleStyleUpdate("secondaryColor", e.target.value)}
                  className="w-16 h-10 p-1 border rounded"
                />
                <Input
                  type="text"
                  value={styles.secondaryColor}
                  onChange={(e) => handleStyleUpdate("secondaryColor", e.target.value)}
                  placeholder="#3b82f6"
                  className="flex-1"
                />
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="background-color">Background Color</Label>
              <div className="flex gap-2">
                <Input
                  id="background-color"
                  type="color"
                  value={styles.backgroundColor}
                  onChange={(e) => handleStyleUpdate("backgroundColor", e.target.value)}
                  className="w-16 h-10 p-1 border rounded"
                />
                <Input
                  type="text"
                  value={styles.backgroundColor}
                  onChange={(e) => handleStyleUpdate("backgroundColor", e.target.value)}
                  placeholder="#ffffff"
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Type className="h-5 w-5" />
            Typography
          </CardTitle>
          <CardDescription>Choose fonts and text sizing for your website</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="font-family">Font Family</Label>
              <Select value={styles.fontFamily} onValueChange={(value) => handleStyleUpdate("fontFamily", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a font" />
                </SelectTrigger>
                <SelectContent>
                  {fontOptions.map((font) => (
                    <SelectItem key={font.value} value={font.value}>
                      {font.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="font-size">Base Font Size</Label>
              <Select value={styles.fontSize} onValueChange={(value) => handleStyleUpdate("fontSize", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select font size" />
                </SelectTrigger>
                <SelectContent>
                  {fontSizeOptions.map((size) => (
                    <SelectItem key={size.value} value={size.value}>
                      {size.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layout className="h-5 w-5" />
            Style Preview
          </CardTitle>
          <CardDescription>See how your style changes will look</CardDescription>
        </CardHeader>
        <CardContent>
          <div
            className="p-6 rounded-lg border"
            style={{
              backgroundColor: styles.backgroundColor,
              fontFamily: styles.fontFamily,
              fontSize: styles.fontSize,
            }}
          >
            <h3 className="text-2xl font-bold mb-2" style={{ color: styles.primaryColor }}>
              Sample Heading
            </h3>
            <p className="mb-4" style={{ color: "#666" }}>
              This is how your text will appear with the selected font family and size.
            </p>
            <div className="flex gap-2">
              <button
                className="px-4 py-2 rounded font-medium text-white"
                style={{ backgroundColor: styles.primaryColor }}
              >
                Primary Button
              </button>
              <button
                className="px-4 py-2 rounded font-medium text-white"
                style={{ backgroundColor: styles.secondaryColor }}
              >
                Secondary Button
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave} size="lg">
          Save Style Changes
        </Button>
      </div>
    </div>
  )
}