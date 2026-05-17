import { PublicNavbar } from "@/components/public-navbar"
import { HeroSection } from "@/components/hero-section"
import { CategoriesSection } from "@/components/categories-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { AboutSection } from "@/components/about-section"
import { CTASection } from "@/components/cta-section"
import { PublicFooter } from "@/components/public-footer"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1">
        <HeroSection />
        <CategoriesSection />
        <HowItWorksSection />
        <AboutSection />
        <CTASection />
      </main>
      <PublicFooter />
    </div>
  )
}
