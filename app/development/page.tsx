import { Navigation } from "@/components/navigation"
import { DevelopmentHero } from "@/components/development-hero"
import { DevelopmentServices } from "@/components/development-services"
import { DevelopmentProcess } from "@/components/development-process"
import { TargetMarket } from "@/components/target-market"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Project Development - Aszena Invest",
  description:
    "Specialized in off-market opportunities and rare locations in Budapest. Expert project development services for international investors.",
}

export default function DevelopmentPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <DevelopmentHero />
      <DevelopmentServices />
      <DevelopmentProcess />
      <TargetMarket />
      <Footer />
    </main>
  )
}
