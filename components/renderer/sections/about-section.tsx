import type { Section } from "@/lib/storage"

interface AboutSectionProps {
  section: Section
  styles: any
}

export function AboutSection({ section }: AboutSectionProps) {
  const hasImage = section.imageUrl && section.imageUrl.trim() !== ""
  const imageDirection = section.imageDirection || "left"

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div
          className={`flex flex-col ${
            hasImage ? "lg:flex-row" : ""
          } items-center gap-12 ${imageDirection === "right" ? "lg:flex-row-reverse" : ""}`}
        >
          {/* Image */}
          {hasImage && (
            <div className="flex-1 max-w-lg">
              <img
                src={section.imageUrl || "/placeholder.svg"}
                alt={section.title}
                className="w-full h-auto rounded-lg shadow-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/about-us-team.png"
                }}
              />
            </div>
          )}

          {/* Content */}
          <div className={`flex-1 ${hasImage ? "" : "text-center"}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 dynamic-primary-text">{section.title}</h2>
            <div className="prose prose-lg max-w-none">
              {section.content.split("\n").map((paragraph, index) => (
                <p key={index} className="mb-4 text-gray-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
