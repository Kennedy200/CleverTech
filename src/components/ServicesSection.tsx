import type React from "react"
// import Image from "next/image"

const ServicesSection: React.FC = () => {
  const services = [
    {
      title: "Website Design & Development",
      description: "Custom responsive websites built with modern technologies and optimized for performance.",
      image: "/src/assets/website-design.jpg",
    },
    {
      title: "Web Applications",
      description: "Full-stack web applications with custom functionality tailored to your business needs.",
      image: "/src/assets/web-applications.jpg",
    },
    {
      title: "Mobile Applications",
      description: "Native and cross-platform mobile apps that deliver exceptional user experiences.",
      image: "/src/assets/mobile-applications.jpg",
    },
    {
      title: "E-commerce Solutions",
      description: "Complete online stores with payment integration, inventory management, and analytics.",
      image: "/src/assets/e-commerce.jpg",
    },
    {
      title: "Ongoing Maintenance & Support",
      description: "Continuous support, updates, and optimization to keep your digital solutions running smoothly.",
      image: "/src/assets/maintenance-support.jpg",
    },
  ]

  return (
    <section className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">What We Do</h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive digital solutions to help your business thrive in the modern world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col transition-all duration-300 hover:shadow-md hover:border-gray-200"
            >
              <div className="mb-4 rounded-lg overflow-hidden border border-gray-100">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-auto object-cover rounded-lg"
                  style={{ aspectRatio: "500 / 300" }} // Maintain aspect ratio
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm mb-4 flex-grow">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
