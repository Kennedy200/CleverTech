"use client"

import type React from "react"
import { Check } from "lucide-react"

const PricingSection: React.FC = () => {
  const whatsappNumber = "+2348083829831"

  const pricingPlans = [
    {
      title: "Starter Website",
      description: "Perfect for small businesses and personal brands",
      price: "$300+",
      features: [
        "Basic 1-5 page website",
        "Mobile responsive design",
        "Contact form integration",
        "Basic SEO optimization",
        "Delivered in 5-7 days",
        "Free domain setup",
      ],
      buttonText: "Get Started",
      whatsappMessage: "I want to inquire about the Starter Website and I am interested in it.",
      isPopular: false,
    },
    {
      title: "Business Website",
      description: "Ideal for growing businesses and professionals",
      price: "$500+",
      features: [
        "6-10 pages with custom design",
        "Advanced contact forms",
        "Blog functionality",
        "SEO-optimized content",
        "Social media integration",
        "Analytics setup",
        "30 days free support",
      ],
      buttonText: "Choose Plan",
      whatsappMessage: "I want to inquire about the Business Website and I am interested in it.",
      isPopular: true,
    },
    {
      title: "Custom Solutions",
      description: "Tailored solutions for complex requirements",
      price: "Contact for Pricing",
      features: [
        "Full-stack web applications",
        "SaaS platforms development",
        "Custom dashboards",
        "API integrations",
        "Database design",
        "Ongoing maintenance",
        "Dedicated project manager",
      ],
      buttonText: "Inquire Now",
      whatsappMessage: "I want to inquire about Custom Solutions and I am interested in it.",
      isPopular: false,
    },
  ]

  const handleWhatsAppClick = (message: string) => {
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank")
  }

  return (
    <section id="pricing" className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Transparent Pricing</h2>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20">
          Choose the perfect package for your needs. No hidden fees, no surprises.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-lg border ${
                plan.isPopular ? "border-green-500 ring-2 ring-green-500" : "border-gray-100"
              } p-8 flex flex-col h-full`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.title}</h3>
              <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
              <div className="text-4xl font-bold text-green-600 mb-6">{plan.price}</div>
              <ul className="space-y-3 text-left flex-grow mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700 text-sm">
                    <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleWhatsAppClick(plan.whatsappMessage)}
                className={`w-full py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 ${
                  plan.isPopular
                    ? "bg-green-600 text-white hover:bg-green-700 focus:ring-green-300"
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-300"
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PricingSection
