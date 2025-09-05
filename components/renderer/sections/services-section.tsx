import type { Section } from "@/lib/storage"

interface ServicesSectionProps {
  section: Section
  styles: any
}

export function ServicesSection({ section }: ServicesSectionProps) {
  // Parse services from content (assuming each line is a service)
  const services = section.content
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((service, index) => ({
      id: index,
      title: service.includes(":") ? service.split(":")[0] : `Service ${index + 1}`,
      description: service.includes(":") ? service.split(":")[1] : service,
    }))

  return (
    <section className="py-16 px-4 dynamic-secondary-bg bg-opacity-5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 dynamic-primary-text">{section.title}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover what we can do for you with our comprehensive range of services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow border dynamic-primary-border border-opacity-10"
            >
              <div className="w-12 h-12 dynamic-primary-bg rounded-lg flex items-center justify-center mb-4">
                <span className="text-white font-bold text-xl">{service.id + 1}</span>
              </div>
              <h3 className="text-xl font-semibold mb-3 dynamic-primary-text">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
