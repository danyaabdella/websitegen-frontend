"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { deleteWebsite } from "@/lib/api"
import { Globe, Edit, Trash2, Eye, Palette } from "lucide-react"
import { useRouter } from "next/navigation"
import { AxiosError } from 'axios'
import { ApiError } from "@/lib/types"

interface Section {
  id: string;
  websiteId: string;
  name: string;
  position: number;
  visible?: boolean;
  createdAt: string;
}

interface Website {
  id: string;
  name: string;
  domain?: string;
  createdAt: string;
  updatedAt?: string;
  ownerId?: string;
  sections?: Section[];
  styles?: { [key: string]: string };
}

interface WebsiteCardProps {
  website: Website;
  onDelete: (id: string) => void;
  userRole: "owner" | "developer";
}

export function WebsiteCard({ website, onDelete, userRole }: WebsiteCardProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this website?")) {
      setIsDeleting(true)
      try {
        await deleteWebsite(website.id)
        onDelete(website.id)
      } catch (err: unknown) {
          const errorMessage = (err as AxiosError<ApiError>)?.response?.data?.error || (err as AxiosError<ApiError>)?.response?.data?.message 
        
      } finally {
        setIsDeleting(false)
      }
    }
  }

  const handleEdit = () => {
    router.push(`/dashboard/websites/${website.id}/edit`)
  }

  const handleStyleEdit = () => {
    router.push(`/dashboard/websites/${website.id}/styles`)
  }

  const handlePreview = () => {
    router.push(`/preview/${website.id}`)
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              {website.name}
            </CardTitle>
            <CardDescription>{website.domain || "No domain set"}</CardDescription>
          </div>
          <Badge variant="secondary">{website.sections?.filter((s) => s.visible).length || 0} sections</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4">
          <Button size="sm" variant="outline" onClick={handlePreview}>
            <Eye className="h-4 w-4 mr-1" />
            Preview
          </Button>
          <Button size="sm" variant="outline" onClick={handleEdit}>
            <Edit className="h-4 w-4 mr-1" />
            {userRole === "owner" ? "Manage Content" : "Edit Content"}
          </Button>
          {userRole === "developer" && (
            <Button size="sm" variant="outline" onClick={handleStyleEdit}>
              <Palette className="h-4 w-4 mr-1" />
              Customize Style
            </Button>
          )}
        </div>
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <span>Updated: {website.updatedAt ? new Date(website.updatedAt).toLocaleDateString() : "N/A"}</span>
          {userRole === "developer" && (
            <Button size="sm" variant="destructive" onClick={handleDelete} disabled={isDeleting}>
              <Trash2 className="h-4 w-4 mr-1" />
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}