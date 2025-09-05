export interface WebsiteConfig {
  id: string
  name: string
  domain: string
  ownerId: string
  createdAt: string
  updatedAt: string
  styles: {
    primaryColor: string
    secondaryColor: string
    fontFamily: string
    fontSize: string
    backgroundColor: string
  }
  content: {
    sections: Section[]
  }
}

export interface Section {
  id: string
  type: "hero" | "about" | "services" | "contact" | "gallery" | "testimonials" | "custom"
  customName?: string
  title: string
  content: string
  imageUrl?: string
  imageDirection?: "left" | "right" | "center"
  visible: boolean
  order: number
}

export interface User {
  id: string
  email: string
  name: string
  role: "owner" | "developer"
  createdAt: string
}

// Local storage keys
const STORAGE_KEYS = {
  WEBSITES: "website_generator_websites",
  USERS: "website_generator_users",
  CURRENT_USER: "website_generator_current_user",
}

// Website management functions
export const saveWebsite = (website: WebsiteConfig): void => {
  const websites = getWebsites()
  const existingIndex = websites.findIndex((w) => w.id === website.id)

  if (existingIndex >= 0) {
    websites[existingIndex] = { ...website, updatedAt: new Date().toISOString() }
  } else {
    websites.push(website)
  }

  localStorage.setItem(STORAGE_KEYS.WEBSITES, JSON.stringify(websites))
}

export const getWebsites = (): WebsiteConfig[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.WEBSITES)
  return stored ? JSON.parse(stored) : []
}

export const getWebsiteById = (id: string): WebsiteConfig | null => {
  const websites = getWebsites()
  return websites.find((w) => w.id === id) || null
}

export const deleteWebsite = (id: string): void => {
  const websites = getWebsites().filter((w) => w.id !== id)
  localStorage.setItem(STORAGE_KEYS.WEBSITES, JSON.stringify(websites))
}

// User management functions
export const saveUser = (user: User): void => {
  const users = getUsers()
  const existingIndex = users.findIndex((u) => u.id === user.id)

  if (existingIndex >= 0) {
    users[existingIndex] = user
  } else {
    users.push(user)
  }

  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
}

export const getUsers = (): User[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.USERS)
  return stored ? JSON.parse(stored) : []
}

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(STORAGE_KEYS.CURRENT_USER)
  return stored ? JSON.parse(stored) : null
}

export const setCurrentUser = (user: User | null): void => {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user))
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER)
  }
}

export const getUsersByRole = (role: "owner" | "developer"): User[] => {
  const users = getUsers()
  return users.filter((user) => user.role === role)
}

export const updateWebsiteOwner = (websiteId: string, newOwnerId: string): void => {
  const websites = getWebsites()
  const websiteIndex = websites.findIndex((w) => w.id === websiteId)

  if (websiteIndex >= 0) {
    websites[websiteIndex] = {
      ...websites[websiteIndex],
      ownerId: newOwnerId,
      updatedAt: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEYS.WEBSITES, JSON.stringify(websites))
  }
}

// Generate unique IDs
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}
