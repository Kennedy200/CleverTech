import type React from "react"
import { Building, Rocket, GitFork, Lightbulb, Cloud, Clock } from "lucide-react"

const TrustedCompanies: React.FC = () => {
  const companies = [
    { name: "TechCorp", icon: Building },
    { name: "StartupHub", icon: Rocket },
    { name: "DigitalFlow", icon: GitFork },
    { name: "InnovateLab", icon: Lightbulb },
    { name: "CloudSync", icon: Cloud },
    { name: "DataVision", icon: Clock },
  ]

  return (
    <section className="bg-white py-16 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-xl sm:text-2xl font-medium text-gray-700 mb-12">Trusted by innovative companies</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {companies.map((company) => (
            <div
              key={company.name}
              className="flex flex-col items-center justify-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:border-gray-200"
            >
              <company.icon className="h-12 w-12 text-gray-400 mb-4" />
              <p className="text-base font-medium text-gray-800">{company.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustedCompanies
