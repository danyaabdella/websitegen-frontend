"use client"

import { useState, useEffect } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  getCurrentUser,
  getWebsites,
  getUsersByRole,
  updateWebsiteOwner,
  type User,
  type WebsiteConfig,
} from "@/lib/storage"
import { Settings, Users, Globe } from "lucide-react"

export default function SettingsPage() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [websites, setWebsites] = useState<WebsiteConfig[]>([])
  const [owners, setOwners] = useState<User[]>([])
  const [selectedOwners, setSelectedOwners] = useState<Record<string, string>>({})

  useEffect(() => {
    const user = getCurrentUser()
    if (user) {
      setCurrentUser(user)

      if (user.role === "developer") {
        const allWebsites = getWebsites()
        const availableOwners = getUsersByRole("owner")
        setWebsites(allWebsites)
        setOwners(availableOwners)

        // Initialize selected owners
        const initialOwners: Record<string, string> = {}
        allWebsites.forEach((website) => {
          initialOwners[website.id] = website.ownerId
        })
        setSelectedOwners(initialOwners)
      }
    }
  }, [])

  const handleOwnerChange = (websiteId: string, newOwnerId: string) => {
    setSelectedOwners((prev) => ({
      ...prev,
      [websiteId]: newOwnerId,
    }))
  }

  const saveOwnerAssignments = () => {
    Object.entries(selectedOwners).forEach(([websiteId, ownerId]) => {
      updateWebsiteOwner(websiteId, ownerId)
    })
    alert("Owner assignments saved successfully!")
  }

  if (!currentUser) {
    return (
      <DashboardLayout>
        <div>Loading...</div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Settings className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Manage your account and website settings</p>
          </div>
        </div>

        {/* User Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              User Profile
            </CardTitle>
            <CardDescription>Your account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Name</Label>
                <p className="text-sm font-medium">{currentUser.name}</p>
              </div>
              <div>
                <Label>Email</Label>
                <p className="text-sm font-medium">{currentUser.email}</p>
              </div>
              <div>
                <Label>Role</Label>
                <Badge variant={currentUser.role === "developer" ? "default" : "secondary"}>
                  {currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}
                </Badge>
              </div>
              <div>
                <Label>Member Since</Label>
                <p className="text-sm font-medium">{new Date(currentUser.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Developer-only: Website Owner Management */}
        {currentUser.role === "developer" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Website Owner Management
              </CardTitle>
              <CardDescription>Assign owners to websites you've created</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {websites.length === 0 ? (
                <p className="text-muted-foreground">No websites created yet.</p>
              ) : (
                <>
                  <div className="space-y-4">
                    {websites.map((website) => (
                      <div key={website.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <h4 className="font-medium">{website.name}</h4>
                          <p className="text-sm text-muted-foreground">{website.domain}</p>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="space-y-2">
                            <Label htmlFor={`owner-${website.id}`}>Assigned Owner</Label>
                            <Select
                              value={selectedOwners[website.id] || ""}
                              onValueChange={(value) => handleOwnerChange(website.id, value)}
                            >
                              <SelectTrigger className="w-48">
                                <SelectValue placeholder="Select an owner" />
                              </SelectTrigger>
                              <SelectContent>
                                {owners.map((owner) => (
                                  <SelectItem key={owner.id} value={owner.id}>
                                    {owner.name} ({owner.email})
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end">
                    <Button onClick={saveOwnerAssignments}>Save Owner Assignments</Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        )}

        {/* Owner-only: Website Access */}
        {currentUser.role === "owner" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Your Websites
              </CardTitle>
              <CardDescription>Websites you have access to manage</CardDescription>
            </CardHeader>
            <CardContent>
              {websites.length === 0 ? (
                <p className="text-muted-foreground">
                  No websites assigned to you yet. Contact a developer to get access.
                </p>
              ) : (
                <div className="space-y-2">
                  {websites.map((website) => (
                    <div key={website.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{website.name}</h4>
                        <p className="text-sm text-muted-foreground">{website.domain}</p>
                      </div>
                      <Badge variant="outline">Content Manager</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
