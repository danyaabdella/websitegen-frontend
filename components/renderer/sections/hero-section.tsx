import type { Section } from "@/lib/storage"

interface HeroSectionProps {
  section: Section
  styles: any
}

export function HeroSection({ section }: HeroSectionProps) {
  const hasImage = section.imageUrl && section.imageUrl.trim() !== ""
  const imageDirection = section.imageDirection || "right"

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="max-w-7xl mx-auto w-full">
        <div
          className={`flex flex-col ${
            hasImage ? "lg:flex-row" : ""
          } items-center gap-12 ${imageDirection === "left" ? "lg:flex-row-reverse" : ""}`}
        >
          {/* Content */}
          <div className={`flex-1 text-center ${hasImage ? "lg:text-left" : ""}`}>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 dynamic-primary-text leading-tight">{section.title}</h1>
            <p className="text-lg md:text-xl mb-8 text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {section.content}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="dynamic-button-primary">Get Started</button>
              <button className="dynamic-button-secondary">Learn More</button>
            </div>
          </div>

          {/* Image */}
          {hasImage && (
            <div className="flex-1 max-w-lg">
              <img
                src={section.imageUrl || "/placeholder.svg"}
                alt={section.title}
                className="w-full h-auto rounded-lg shadow-2xl"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/abstract-hero.png"
                }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
