"use client"

import { useState } from "react"
import { ExternalLink } from "lucide-react"

interface PortfolioItem {
  id: number
  title: string
  description: string
  category: "Web" | "App" | "E-commerce"
  image: string
  link: string
  technologies: string[]
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "The Business Hub",
    description:
      "Comprehensive business networking platform connecting entrepreneurs and professionals across Nigeria.",
    category: "Web",
    image: "/src/assets/no1.png",
    link: "https://thebusinesshub.ng/",
    technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "Nissan Nigeria",
    description: "Official automotive website showcasing Nissan vehicles with advanced search and comparison features.",
    category: "Web",
    image: "/src/assets/no2.png",
    link: "https://www.nissan.ng/",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
  },
  {
    id: 3,
    title: "Domino's Pizza Nigeria",
    description: "Online food ordering platform with real-time tracking and seamless payment integration.",
    category: "E-commerce",
    image: "/src/assets/no3.png",
    link: "https://www.dominos.ng/",
    technologies: ["React", "Stripe", "Firebase", "Material-UI"],
  },
  {
    id: 4,
    title: "Queen Right Colonies",
    description: "Professional beekeeping and honey production business website with e-commerce capabilities.",
    category: "E-commerce",
    image: "/src/assets/no4.png",
    link: "https://www.queenrightcolonies.com/",
    technologies: ["WordPress", "WooCommerce", "PHP", "MySQL"],
  },
  {
    id: 5,
    title: "Fair Money",
    description:
      "Digital lending platform providing instant loans and financial services to individuals and businesses.",
    category: "App",
    image: "/src/assets/no5.png",
    link: "https://fairmoney.io/",
    technologies: ["React Native", "Node.js", "AWS", "MongoDB"],
  },
  {
    id: 6,
    title: "CropnCarry",
    description: "Agricultural marketplace connecting farmers directly with consumers for fresh produce delivery.",
    category: "E-commerce",
    image: "/src/assets/no6.png",
    link: "https://www.cropncarry.com/",
    technologies: ["Vue.js", "Laravel", "MySQL", "Bootstrap"],
  },
]

const categories = ["All", "Web", "App", "E-commerce"] as const

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof categories)[number]>("All")

  const filteredItems =
    activeFilter === "All" ? portfolioItems : portfolioItems.filter((item) => item.category === activeFilter)

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Portfolio</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Take a look at some of our recent projects and see how we've helped businesses succeed
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap gap-2 bg-white rounded-full p-2 shadow-sm">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeFilter === category
                    ? "bg-green-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Card Content */}
              <div className="p-6">
                {/* Category Tag */}
                <div className="mb-3">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      item.category === "Web"
                        ? "bg-green-100 text-green-600"
                        : item.category === "App"
                          ? "bg-blue-100 text-blue-600"
                          : "bg-purple-100 text-purple-600"
                    }`}
                  >
                    {item.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{item.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {item.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* View Project Link */}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-500 hover:text-green-600 font-medium text-sm transition-colors duration-200"
                >
                  View Project
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
