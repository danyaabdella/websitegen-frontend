import type { Section } from "@/lib/storage"

interface GallerySectionProps {
  section: Section
  styles: any
}

export function GallerySection({ section }: GallerySectionProps) {
  // Generate sample gallery images
  const galleryImages = [
    { id: 1, url: "/gallery-image-1.png", alt: "Gallery Image 1" },
    { id: 2, url: "/abstract-geometric-gallery.png", alt: "Gallery Image 2" },
    { id: 3, url: "/abstract-geometric-sculpture.png", alt: "Gallery Image 3" },
    { id: 4, url: "/gallery-image-4.png", alt: "Gallery Image 4" },
    { id: 5, url: "/gallery-image-5.png", alt: "Gallery Image 5" },
    { id: 6, url: "/abstract-geometric-sculpture.png", alt: "Gallery Image 6" },
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 dynamic-primary-text">{section.title}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{section.content}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <img
                src={image.url || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                <button className="opacity-0 group-hover:opacity-100 dynamic-button-primary transition-opacity duration-300">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
