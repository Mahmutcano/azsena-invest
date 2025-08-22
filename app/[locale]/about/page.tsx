import { Navigation } from "@/components/navigation"
import { AboutHero } from "@/components/about-hero"
import { MissionVision } from "@/components/mission-vision"
import { CompanyValues } from "@/components/company-values"
import { TeamSection } from "@/components/team-section"
import { Footer } from "@/components/footer"
import { locales } from "@/lib/i18n"

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const metadata = {
  title: "About - Aszena Invest",
  description:
    "Learn about Aszena Invest, Budapest's trusted real estate investment company operating since 2010 with 30+ years of market experience.",
}

export default function LocalizedAboutPage() {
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
