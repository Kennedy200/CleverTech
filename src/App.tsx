import Header from "../src/components/Header"
import TrustedCompanies from "./components/TrustedCompanies"
import ServicesSection from "./components/ServicesSection"
import PricingSection from "./components/PricingSection"
import PortfolioSection from "./components/PortfolioSection"
import TeamSection from "./components/TeamSection"
import TestimonialsSection from "./components/TestimonialsSection"
import ContactSection from "./components/ContactSection"
import Footer from "./components/Footer"

export default function Page() {
  return (
    <div>
      <Header />
      <TrustedCompanies />
      <ServicesSection />
      <PricingSection />
      <PortfolioSection />
      <TeamSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
