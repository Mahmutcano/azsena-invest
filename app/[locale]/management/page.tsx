import { Navigation } from "@/components/navigation"
import { ManagementHero } from "@/components/management-hero"
import { ManagementServices } from "@/components/management-services"
import { OptimizationFocus } from "@/components/optimization-focus"
import { ManagementProcess } from "@/components/management-process"
import { Footer } from "@/components/footer"
import { locales } from "@/lib/i18n"

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const metadata = {
  title: "Project Management - Aszena Invest",
  description:
    "Comprehensive project management services with budget, time and quality optimization for maximum investment value in Budapest real estate.",
}

export default function LocalizedManagementPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ManagementHero />
      <ManagementServices />
      <OptimizationFocus />
      <ManagementProcess />
      <Footer />
    </main>
  )
}
