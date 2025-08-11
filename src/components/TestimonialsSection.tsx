import { Star } from "lucide-react"

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      quote:
        "CleverTech delivered exactly what we needed. The dashboard they built has transformed how we track our business metrics. Outstanding work and great communication throughout the project.",
      name: "David Johnson",
      company: "TechFlow Solutions",
      project: "Business Analytics Dashboard",
      image: "/src/assets/no7.png",
    },
    {
      id: 2,
      quote:
        "Our online sales increased by 300% after launching the new website. The team understood our vision perfectly and created a beautiful, functional platform that our customers love.",
      name: "Maria Rodriguez",
      company: "EcoLifestyle Store",
      project: "E-commerce Website",
      image: "/src/assets/no9.png",
    },
    {
      id: 3,
      quote:
        "The new website perfectly represents our brand and mission. CleverTech not only delivered a stunning design but also improved our site performance significantly. Highly recommended!",
      name: "Alex Chen",
      company: "StartupHub Incubator",
      project: "Corporate Website Redesign",
      image: "/src/assets/no8.png",
    },
  ]

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">What Our Clients Say</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Star Rating */}
              <div className="flex mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-700 mb-8 leading-relaxed">"{testimonial.quote}"</blockquote>

              {/* Client Info */}
              <div className="flex items-center">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.company}</p>
                  <p className="text-green-600 text-sm font-medium">{testimonial.project}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
