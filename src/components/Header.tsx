"use client"

import type React from "react"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const targetId = href.replace("#", "")
    const targetElement = document.getElementById(targetId)

    if (targetElement) {
      const headerHeight = 80 // Account for fixed header height
      const targetPosition = targetElement.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      })
    }

    // Close mobile menu if open
    if (isMenuOpen) {
      setIsMenuOpen(false)
    }
  }

  const handleStartProject = () => {
    const message =
      "Hello CleverTech! I'm interested in starting a new project and would like to discuss my requirements with your team."
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/2348083829831?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Pricing", href: "#pricing" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Team", href: "#team" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <div id="home" className="min-h-screen relative">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("background.jpg")' }}
      />
      <div className="absolute inset-0 bg-white/85 backdrop-blur-[0.5px]" />

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation Header */}
        <header className="bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 lg:h-20">
              {/* Logo */}
              <div className="flex-shrink-0">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 italic tracking-tight">CleverTech</h1>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex space-x-1">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleSmoothScroll(e, item.href)}
                    className="text-gray-700 hover:text-green-600 px-4 py-2 text-sm font-medium transition-all duration-300 hover:bg-green-50 rounded-lg relative group cursor-pointer"
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                  </a>
                ))}
              </nav>

              {/* Mobile menu button */}
              <div className="lg:hidden">
                <button
                  onClick={toggleMenu}
                  className="text-gray-700 hover:text-green-600 focus:outline-none focus:text-green-600 transition-all duration-300 p-2 rounded-lg hover:bg-green-50"
                  aria-label="Toggle menu"
                >
                  {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Navigation Menu - Overlay */}
        {isMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-[9999]">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />

            {/* Menu Content */}
            <div className="relative bg-white shadow-2xl border-b border-gray-100 mx-4 mt-20 rounded-2xl overflow-hidden">
              {/* Mobile Menu Header with Logo and Close Button */}
              <div className="flex justify-between items-center px-4 py-4 border-b border-gray-100">
                <h1 className="text-xl font-bold text-gray-900 italic tracking-tight">CleverTech</h1>
                <button
                  onClick={toggleMenu}
                  className="text-gray-700 hover:text-green-600 focus:outline-none focus:text-green-600 transition-all duration-300 p-2 rounded-lg hover:bg-green-50"
                  aria-label="Close menu"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="px-4 pt-4 pb-6">
                <div className="space-y-2">
                  {navItems.map((item, index) => (
                    <div key={item.name} className="relative">
                      <a
                        href={item.href}
                        onClick={(e) => handleSmoothScroll(e, item.href)}
                        className={`text-gray-700 hover:text-green-600 hover:bg-green-50 active:bg-green-100 block px-6 py-4 text-base font-medium transition-all duration-300 rounded-xl text-center relative group border border-transparent hover:border-green-200 active:scale-95 cursor-pointer ${
                          isMenuOpen ? "animate-in slide-in-from-left-5 fade-in" : ""
                        }`}
                        style={{
                          animationDelay: `${index * 50}ms`,
                        }}
                      >
                        {item.name}
                        {/* Hover indicator line */}
                        <span className="absolute bottom-2 left-1/2 w-0 h-0.5 bg-green-600 transition-all duration-300 group-hover:w-8 group-hover:left-1/2 group-hover:-translate-x-1/2"></span>
                      </a>
                      {/* Border line between items (except last item) */}
                      {index < navItems.length - 1 && (
                        <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto text-center py-16 sm:py-24 lg:py-32">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 lg:mb-8 leading-tight tracking-tight">
              Building Clever Digital Solutions for{" "}
              <span className="text-green-600 relative inline-block">
                Modern Businesses
                <svg
                  className="absolute -bottom-1 left-0 w-full h-4 text-green-400 opacity-80"
                  viewBox="0 0 100 12"
                  preserveAspectRatio="none"
                >
                  <path d="M2,10 Q50,2 98,10" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-8 lg:mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
              We design, develop, and deploy websites and apps that work for you.
            </p>

            <button
              onClick={handleStartProject}
              className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold px-8 lg:px-12 py-4 lg:py-5 rounded-full text-base lg:text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-green-300 shadow-lg"
            >
              Start Your Project Today
            </button>

            {/* Additional compelling text for mobile */}
            <div className="mt-8 lg:mt-12 max-w-2xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">Lightning Fast</h3>
                  <p className="text-sm text-gray-600">Delivered in record time without compromising quality</p>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">100% Reliable</h3>
                  <p className="text-sm text-gray-600">Trusted by businesses worldwide for consistent results</p>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-2">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 109.75 9.75c0-1.856-.5-3.6-1.372-5.18"
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">24/7 Support</h3>
                  <p className="text-sm text-gray-600">Always here when you need us most</p>
                </div>
              </div>

              <div className="mt-6 text-center">
                <p className="text-gray-600 font-medium">
                  Join <span className="text-green-600 font-semibold">500+</span> satisfied clients who chose excellence
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Header
