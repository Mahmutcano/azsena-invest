import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { DevelopmentSummary } from "@/components/development-summary"
import { ManagementSummary } from "@/components/management-summary"
import { StatisticsSection } from "@/components/statistics-section"
import { BlogSection } from "@/components/blog-section"
import { FaqSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <DevelopmentSummary />
      <ManagementSummary />
      <StatisticsSection />
      <BlogSection />
      <FaqSection />
      <Footer />
    </main>
  )
}
