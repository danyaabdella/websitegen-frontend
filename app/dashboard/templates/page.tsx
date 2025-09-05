// "use client"

// import { useState, useEffect } from "react"
// import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
// import { TemplateSelector } from "@/components/dashboard/template-selector"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { getCurrentUser, type User } from "@/lib/storage"
// import { templates } from "@/lib/templates"

// import { Palette, Sparkles, Eye } from "lucide-react"
// import { useRouter } from "next/navigation"
// import { Section, Template } from "@/lib/types" 

// export default function TemplatesPage() {
//   const [user, setUser] = useState<User | null>(null)
//   const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
//   const router = useRouter()

//   useEffect(() => {
//     const currentUser = getCurrentUser()
//     if (!currentUser) {
//       router.push("/")
//     } else {
//       setUser(currentUser)
//     }
//   }, [router])

//   if (!user) {
//     return <div>Loading...</div>
//   }

//   const handleTemplateSelect = (template: Template) => {
//     setSelectedTemplate(template);
//   };

//   return (
//     <DashboardLayout>
//       <div className="space-y-6">
//         <div className="flex justify-between items-center">
//           <div>
//             <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
//               <Palette className="h-8 w-8 text-primary" />
//               Template Library
//             </h1>
//             <p className="text-muted-foreground">Explore our collection of professionally designed website templates</p>
//           </div>
//         </div>

//         {/* Template Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//           <Card>
//             <CardHeader className="pb-3">
//               <CardTitle className="text-sm font-medium">Total Templates</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold text-primary">{templates.length}</div>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader className="pb-3">
//               <CardTitle className="text-sm font-medium">Categories</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold text-primary">{new Set(templates.map((t) => t.category)).size}</div>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader className="pb-3">
//               <CardTitle className="text-sm font-medium">Most Popular</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="text-sm font-medium">Modern Business</div>
//               <div className="text-xs text-muted-foreground">Professional & Clean</div>
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader className="pb-3">
//               <CardTitle className="text-sm font-medium">Latest</CardTitle>
//             </CardHeader>
//             <CardContent>
//               <div className="text-sm font-medium">Minimal Agency</div>
//               <div className="text-xs text-muted-foreground">Creative & Modern</div>
//             </CardContent>
//           </Card>
//         </div>

//         {/* Template Selector */}
//         <Card>
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               <Sparkles className="h-5 w-5" />
//               Browse Templates
//             </CardTitle>
//             <CardDescription>
//               Click on any template to preview its design and features. Perfect for getting started quickly with
//               professional layouts.
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <TemplateSelector selectedTemplate={selectedTemplate} onTemplateSelect={handleTemplateSelect} />
//           </CardContent>
//         </Card>

//         {/* Selected Template Details */}
//         {selectedTemplate && (
//           <Card>
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <Eye className="h-5 w-5" />
//                 Template Details: {selectedTemplate.name}
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <h4 className="font-semibold mb-2">Description</h4>
//                   <p className="text-muted-foreground">{selectedTemplate.description}</p>

//                   <h4 className="font-semibold mt-4 mb-2">Category</h4>
//                   <Badge variant="secondary" className="capitalize">
//                     {selectedTemplate.category}
//                   </Badge>

//                   <h4 className="font-semibold mt-4 mb-2">Sections Included</h4>
//                   <div className="flex flex-wrap gap-2">
//                     {selectedTemplate.sections.map((section: Omit<Section, "id" | "websiteId" | "createdAt">, index: number) => (
//                       <Badge key={index} variant="outline" className="capitalize">
//                         {section.type}
//                       </Badge>
//                     ))}
//                   </div>
//                 </div>

//                 <div>
//                   <h4 className="font-semibold mb-2">Style Configuration</h4>
//                   <div className="space-y-2 text-sm">
//                     <div className="flex items-center gap-2">
//                       <span className="text-muted-foreground">Primary Color:</span>
//                       <div
//                         className="w-4 h-4 rounded border"
//                         style={{ backgroundColor: selectedTemplate.styles.primaryColor }}
//                       />
//                       <span className="font-mono">{selectedTemplate.styles.primaryColor}</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <span className="text-muted-foreground">Secondary Color:</span>
//                       <div
//                         className="w-4 h-4 rounded border"
//                         style={{ backgroundColor: selectedTemplate.styles.secondaryColor }}
//                       />
//                       <span className="font-mono">{selectedTemplate.styles.secondaryColor}</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <span className="text-muted-foreground">Font Family:</span>
//                       <span>{selectedTemplate.styles.fontFamily}</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <span className="text-muted-foreground">Font Size:</span>
//                       <span>{selectedTemplate.styles.fontSize}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="pt-4 border-t">
//                 <p className="text-sm text-muted-foreground mb-4">
//                   Ready to use this template? Create a new website and select "{selectedTemplate.name}" to get started.
//                 </p>
//                 <Button onClick={() => router.push("/dashboard")}>
//                   <Sparkles className="h-4 w-4 mr-2" />
//                   Create Website with This Template
//                 </Button>
//               </div>
//             </CardContent>
//           </Card>
//         )}
//       </div>
//     </DashboardLayout>
//   )
// }
"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { TemplateSelector } from "@/components/dashboard/template-selector"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getCurrentUser, type User } from "@/lib/storage"
import { templates } from "@/lib/templates"
import { Palette, Sparkles, Eye } from "lucide-react"
import { useRouter } from "next/navigation"
import { Section, Template } from "@/lib/types"

export default function TemplatesPage() {
  const [user, setUser] = useState<User | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
  const router = useRouter()

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      router.push("/")
    } else {
      setUser(currentUser)
    }
  }, [router])

  if (!user) {
    return <div>Loading...</div>
  }

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
              <Palette className="h-8 w-8 text-primary" />
              Template Library
            </h1>
            <p className="text-muted-foreground">Explore our collection of professionally designed website templates</p>
          </div>
        </div>

        {/* Template Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{templates.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{new Set(templates.map((t) => t.category)).size}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Most Popular</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm font-medium">Modern Business</div>
              <div className="text-xs text-muted-foreground">Professional & Clean</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Latest</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm font-medium">Minimal Agency</div>
              <div className="text-xs text-muted-foreground">Creative & Modern</div>
            </CardContent>
          </Card>
        </div>

        {/* Template Selector */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Browse Templates
            </CardTitle>
            <CardDescription>
              Click on any template to preview its design and features. Perfect for getting started quickly with
              professional layouts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TemplateSelector selectedTemplate={selectedTemplate} onTemplateSelect={handleTemplateSelect} />
          </CardContent>
        </Card>

        {/* Selected Template Details */}
        {selectedTemplate && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Template Details: {selectedTemplate.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Description</h4>
                  <p className="text-muted-foreground">{selectedTemplate.description}</p>

                  <h4 className="font-semibold mt-4 mb-2">Category</h4>
                  <Badge variant="secondary" className="capitalize">
                    {selectedTemplate.category}
                  </Badge>

                  <h4 className="font-semibold mt-4 mb-2">Sections Included</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTemplate.sections.map((section: Omit<Section, "id" | "websiteId" | "createdAt">, index: number) => (
                      <Badge key={index} variant="outline" className="capitalize">
                        {section.type}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Style Configuration</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Primary Color:</span>
                      <div
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: selectedTemplate.styles?.primaryColor || "#000000" }}
                      />
                      <span className="font-mono">{selectedTemplate.styles?.primaryColor || "#000000"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Secondary Color:</span>
                      <div
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: selectedTemplate.styles?.secondaryColor || "#000000" }}
                      />
                      <span className="font-mono">{selectedTemplate.styles?.secondaryColor || "#000000"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Font Family:</span>
                      <span>{selectedTemplate.styles?.fontFamily || "Arial"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Font Size:</span>
                      <span>{selectedTemplate.styles?.fontSize || "16px"}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground mb-4">
                  Ready to use this template? Create a new website and select "{selectedTemplate.name}" to get started.
                </p>
                <Button onClick={() => router.push("/dashboard")}>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Create Website with This Template
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}


