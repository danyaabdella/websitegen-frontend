export interface User {
    id: string;
    name: string; // Adjusted from fullname to match DashboardLayout
    email: string;
    role: string;
    createdAt: string;
  }
  
  export interface Section {
    id: string;
    // websiteId: string;
    type: "hero" | "about" | "services" | "contact" | "gallery" | "testimonials" | "custom";
    customName?: string;
    title: string;
    content: string;
    visible?: boolean;
    order: number;
    // createdAt: string;
    imageUrl?: string; // Added to match templates.ts
    imageDirection?: "left" | "right" | "center"; // Added to match templates.ts
  }
  
  export interface WebsiteConfig {
    id: string;
    name: string;
    domain?: string;
    createdAt: string;
    updatedAt?: string;
    ownerId?: string;
    sections?: Section[];
    styles?: {
      primaryColor?: string ;
      secondaryColor?: string;
      fontFamily?: string;
      fontSize?: string ;
      backgroundColor?: string;
    };
    content?: {
      sections: Section[];
    };
  }
  
  export interface Template {
    id: string;
    name: string;
    description?: string;
    thumbnail?: string;
    category?:  "business" | "portfolio" | "restaurant" | "blog" | "ecommerce" | "agency";
    styles?: {
      primaryColor?: string;
      secondaryColor?: string;
      fontFamily?: string;
      fontSize?: string;
      backgroundColor?: string ,

    };
    sections: Omit<Section, "id" | "websiteId" | "createdAt">[]; 
  }
  export interface ApiError {
    error?: string;
    message?: string; // Optional additional field for flexibility
  }
  export type TemplateCategory = string | null;