import type { Section } from "@/lib/storage"

interface TestimonialsSectionProps {
  section: Section
  styles: any
}

export function TestimonialsSection({ section }: TestimonialsSectionProps) {
  // Sample testimonials
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO, TechCorp",
      content: "This service exceeded our expectations. The team was professional and delivered outstanding results.",
      avatar: "/professional-woman-avatar.png",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Marketing Director",
      content: "Incredible attention to detail and customer service. I would highly recommend them to anyone.",
      avatar: "/professional-man-avatar.png",
    },
    {
      id: 3,
      name: "Emily Davis",
      role: "Startup Founder",
      content: "They helped us achieve our goals faster than we thought possible. Truly exceptional work.",
      avatar: "/business-woman-avatar.png",
    },
  ]

  return (
    <section className="py-16 px-4 dynamic-secondary-bg bg-opacity-5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 dynamic-primary-text">{section.title}</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{section.content}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-semibold dynamic-primary-text">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">"{testimonial.content}"</p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">
                    ⭐
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
