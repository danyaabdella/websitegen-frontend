"use client"

import { useMemo } from "react"
import type { WebsiteConfig } from "@/lib/storage"
import { HeroSection } from "./sections/hero-section"
import { AboutSection } from "./sections/about-section"
import { ServicesSection } from "./sections/services-section"
import { ContactSection } from "./sections/contact-section"
import { GallerySection } from "./sections/gallery-section"
import { TestimonialsSection } from "./sections/testimonials-section"

interface DynamicWebsiteRendererProps {
  website: WebsiteConfig
}

export function DynamicWebsiteRenderer({ website }: DynamicWebsiteRendererProps) {
  // Generate dynamic CSS based on website styles
  const dynamicStyles = useMemo(() => {
    const { styles } = website
    return `
      .dynamic-website {
        --dynamic-primary: ${styles.primaryColor};
        --dynamic-secondary: ${styles.secondaryColor};
        --dynamic-background: ${styles.backgroundColor};
        --dynamic-font-family: ${styles.fontFamily}, sans-serif;
        --dynamic-font-size: ${styles.fontSize};
      }
      
      .dynamic-website * {
        font-family: var(--dynamic-font-family);
      }
      
      .dynamic-website .dynamic-primary-bg {
        background-color: var(--dynamic-primary);
      }
      
      .dynamic-website .dynamic-secondary-bg {
        background-color: var(--dynamic-secondary);
      }
      
      .dynamic-website .dynamic-primary-text {
        color: var(--dynamic-primary);
      }
      
      .dynamic-website .dynamic-secondary-text {
        color: var(--dynamic-secondary);
      }
      
      .dynamic-website .dynamic-primary-border {
        border-color: var(--dynamic-primary);
      }
      
      .dynamic-website .dynamic-button-primary {
        background-color: var(--dynamic-primary);
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 6px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s;
      }
      
      .dynamic-website .dynamic-button-primary:hover {
        opacity: 0.9;
        transform: translateY(-1px);
      }
      
      .dynamic-website .dynamic-button-secondary {
        background-color: var(--dynamic-secondary);
        color: white;
        border: none;
        padding: 12px 24px;
        border-radius: 6px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s;
      }
      
      .dynamic-website .dynamic-button-secondary:hover {
        opacity: 0.9;
        transform: translateY(-1px);
      }
    `
  }, [website])

  // Get visible sections sorted by order
  const visibleSections = website.content.sections
    .filter((section) => section.visible)
    .sort((a, b) => a.order - b.order)

  const renderSection = (section: any) => {
    const commonProps = {
      key: section.id,
      section,
      styles: website.styles,
    }

    switch (section.type) {
      case "hero":
        return <HeroSection {...commonProps} />
      case "about":
        return <AboutSection {...commonProps} />
      case "services":
        return <ServicesSection {...commonProps} />
      case "contact":
        return <ContactSection {...commonProps} />
      case "gallery":
        return <GallerySection {...commonProps} />
      case "testimonials":
        return <TestimonialsSection {...commonProps} />
      case "custom":
        return <CustomSection {...commonProps} />
      default:
        return null
    }
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: dynamicStyles }} />
      <div className="dynamic-website" style={{ backgroundColor: website.styles.backgroundColor }}>
        {visibleSections.map(renderSection)}
      </div>
    </>
  )
}

function CustomSection({ section, styles }: { section: any; styles: any }) {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 dynamic-primary-text">{section.title}</h2>
          <div className="prose prose-lg mx-auto dynamic-secondary-text">
            <p>{section.content}</p>
          </div>
        </div>
        {section.imageUrl && (
          <div className="flex justify-center">
            <img
              src={section.imageUrl || "/placeholder.svg"}
              alt={section.title}
              className="max-w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        )}
      </div>
    </section>
  )
}
