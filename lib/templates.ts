import type { WebsiteConfig, Section, Template } from "./types"
import { generateId } from "./storage"

// export interface Template {
//   id: string
//   name: string
//   description: string
//   category: "business" | "portfolio" | "restaurant" | "blog" | "ecommerce" | "agency"
//   thumbnail: string
//   styles: WebsiteConfig["styles"]
//   sections: Omit<Section, "id">[]
// }

export const templates: Template[] = [
  {
    id: "modern-business",
    name: "Modern Business",
    description: "Clean and professional design perfect for corporate websites and service businesses",
    category: "business",
    thumbnail: "/template-modern-business.jpg",
    styles: {
      primaryColor: "#1e3a8a",
      secondaryColor: "#3b82f6",
      fontFamily: "Inter",
      fontSize: "16px",
      backgroundColor: "#ffffff",
    },
    sections: [
      {
        type: "hero",
        title: "Transform Your Business Today",
        content:
          "We provide innovative solutions that help your business grow and succeed in today's competitive market.",
        imageUrl: "/business-hero.jpg",
        imageDirection: "right",
        visible: true,
        order: 1,
      },
      {
        type: "about",
        title: "About Our Company",
        content:
          "With over 10 years of experience, we've helped hundreds of businesses achieve their goals through strategic planning and innovative solutions.",
        imageUrl: "/business-team.jpg",
        imageDirection: "left",
        visible: true,
        order: 2,
      },
      {
        type: "services",
        title: "Our Services",
        content:
          "Consulting: Strategic business consulting and planning\nDevelopment: Custom software and web development\nMarketing: Digital marketing and brand strategy\nSupport: 24/7 customer support and maintenance",
        visible: true,
        order: 3,
      },
      {
        type: "contact",
        title: "Get In Touch",
        content: "Ready to take your business to the next level? Contact us today for a free consultation.",
        visible: true,
        order: 4,
      },
    ],
  },
  {
    id: "creative-portfolio",
    name: "Creative Portfolio",
    description: "Showcase your creative work with this stunning portfolio template",
    category: "portfolio",
    thumbnail: "/template-creative-portfolio.jpg",
    styles: {
      primaryColor: "#7c3aed",
      secondaryColor: "#a855f7",
      fontFamily: "Poppins",
      fontSize: "16px",
      backgroundColor: "#fefefe",
    },
    sections: [
      {
        type: "hero",
        title: "Creative Designer & Developer",
        content:
          "I create beautiful digital experiences that inspire and engage users through thoughtful design and innovative technology.",
        imageUrl: "/portfolio-hero.jpg",
        imageDirection: "center",
        visible: true,
        order: 1,
      },
      {
        type: "about",
        title: "About Me",
        content:
          "I'm a passionate designer and developer with 5+ years of experience creating digital products. I specialize in user experience design, web development, and brand identity.",
        imageUrl: "/creative-workspace.jpg",
        imageDirection: "right",
        visible: true,
        order: 2,
      },
      {
        type: "gallery",
        title: "My Work",
        content: "Explore my latest projects and creative endeavors",
        visible: true,
        order: 3,
      },
      {
        type: "contact",
        title: "Let's Work Together",
        content: "Have a project in mind? I'd love to hear about it and discuss how we can bring your vision to life.",
        visible: true,
        order: 4,
      },
    ],
  },
  {
    id: "restaurant-deluxe",
    name: "Restaurant Deluxe",
    description: "Elegant restaurant template with menu showcase and reservation system",
    category: "restaurant",
    thumbnail: "/template-restaurant.jpg",
    styles: {
      primaryColor: "#dc2626",
      secondaryColor: "#f59e0b",
      fontFamily: "Montserrat",
      fontSize: "16px",
      backgroundColor: "#fffbeb",
    },
    sections: [
      {
        type: "hero",
        title: "Authentic Italian Cuisine",
        content:
          "Experience the finest Italian dining with our chef's special recipes passed down through generations.",
        imageUrl: "/restaurant-interior.jpg",
        imageDirection: "center",
        visible: true,
        order: 1,
      },
      {
        type: "about",
        title: "Our Story",
        content:
          "Founded in 1985, our family restaurant has been serving authentic Italian cuisine with passion and tradition. Every dish is prepared with the finest ingredients imported directly from Italy.",
        imageUrl: "/chef-cooking.jpg",
        imageDirection: "left",
        visible: true,
        order: 2,
      },
      {
        type: "services",
        title: "Our Menu",
        content:
          "Antipasti: Fresh bruschetta, antipasto platter, caprese salad\nPasta: Homemade linguine, classic carbonara, seafood risotto\nMain Courses: Osso buco, grilled branzino, veal marsala\nDesserts: Tiramisu, panna cotta, gelato selection",
        visible: true,
        order: 3,
      },
      {
        type: "contact",
        title: "Reservations",
        content:
          "Book your table today and experience unforgettable Italian dining. We're open Tuesday through Sunday, 5 PM to 11 PM.",
        visible: true,
        order: 4,
      },
    ],
  },
  {
    id: "tech-startup",
    name: "Tech Startup",
    description: "Modern and dynamic template perfect for technology companies and startups",
    category: "business",
    thumbnail: "/template-tech-startup.jpg",
    styles: {
      primaryColor: "#059669",
      secondaryColor: "#10b981",
      fontFamily: "Inter",
      fontSize: "16px",
      backgroundColor: "#ffffff",
    },
    sections: [
      {
        type: "hero",
        title: "Innovation Meets Excellence",
        content:
          "We're building the future of technology with cutting-edge solutions that transform industries and empower businesses worldwide.",
        imageUrl: "/tech-innovation.jpg",
        imageDirection: "right",
        visible: true,
        order: 1,
      },
      {
        type: "about",
        title: "Our Mission",
        content:
          "To democratize technology and make powerful tools accessible to everyone. We believe in the power of innovation to solve real-world problems.",
        imageUrl: "/tech-team.jpg",
        imageDirection: "left",
        visible: true,
        order: 2,
      },
      {
        type: "services",
        title: "What We Do",
        content:
          "AI Solutions: Machine learning and artificial intelligence platforms\nCloud Services: Scalable cloud infrastructure and deployment\nMobile Apps: Native and cross-platform mobile applications\nConsulting: Technology strategy and digital transformation",
        visible: true,
        order: 3,
      },
      {
        type: "testimonials",
        title: "What Our Clients Say",
        content: "Hear from the companies that trust us with their technology needs",
        visible: true,
        order: 4,
      },
      {
        type: "contact",
        title: "Start Your Journey",
        content:
          "Ready to transform your business with technology? Let's discuss your project and explore the possibilities.",
        visible: true,
        order: 5,
      },
    ],
  },
  {
    id: "minimal-agency",
    name: "Minimal Agency",
    description: "Clean and minimal design for creative agencies and design studios",
    category: "agency",
    thumbnail: "/template-minimal-agency.jpg",
    styles: {
      primaryColor: "#1f2937",
      secondaryColor: "#6b7280",
      fontFamily: "Inter",
      fontSize: "16px",
      backgroundColor: "#ffffff",
    },
    sections: [
      {
        type: "hero",
        title: "Design That Speaks",
        content:
          "We craft exceptional digital experiences through thoughtful design, strategic thinking, and meticulous attention to detail.",
        imageUrl: "/minimal-design.jpg",
        imageDirection: "center",
        visible: true,
        order: 1,
      },
      {
        type: "about",
        title: "Our Approach",
        content:
          "We believe great design is invisible. It solves problems, communicates clearly, and creates emotional connections between brands and their audiences.",
        imageUrl: "/design-process.jpg",
        imageDirection: "right",
        visible: true,
        order: 2,
      },
      {
        type: "services",
        title: "Services",
        content:
          "Brand Identity: Logo design, brand guidelines, visual identity systems\nWeb Design: Responsive websites, user experience design, interface design\nDigital Strategy: Content strategy, user research, conversion optimization\nPrint Design: Marketing materials, packaging design, editorial layout",
        visible: true,
        order: 3,
      },
      {
        type: "gallery",
        title: "Selected Work",
        content: "A curated selection of our recent projects",
        visible: true,
        order: 4,
      },
      {
        type: "contact",
        title: "Let's Create Together",
        content: "Have a project in mind? We'd love to hear about your vision and explore how we can bring it to life.",
        visible: true,
        order: 5,
      },
    ],
  },
]

export const getTemplateById = (id: string): Template | null => {
  return templates.find((template) => template.id === id) || null
}

export const getTemplatesByCategory = (category: Template["category"]): Template[] => {
  return templates.filter((template) => template.category === category)
}

export const createWebsiteFromTemplate = (
  template: Template,
  websiteName: string,
  domain: string,
  ownerId: string,
): WebsiteConfig => {
  return {
    id: generateId(),
    name: websiteName,
    domain,
    ownerId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    styles: { ...template.styles },
    content: {
      sections: template.sections.map((section, index) => ({
        ...section,
        id: generateId(),  
        order: index + 1,
      })),
    },
  }
}
