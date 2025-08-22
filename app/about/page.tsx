import { Navigation } from "@/components/navigation"
import { AboutHero } from "@/components/about-hero"
import { MissionVision } from "@/components/mission-vision"
import { CompanyValues } from "@/components/company-values"
import { TeamSection } from "@/components/team-section"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About - Aszena Invest",
  description:
    "Learn about Aszena Invest, Budapest's trusted real estate investment company operating since 2010 with 30+ years of market experience.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <AboutHero />
      <MissionVision />
      <CompanyValues />
      <TeamSection />
      <Footer />
    </main>
  )
}
