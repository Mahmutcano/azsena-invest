import { Navigation } from "@/components/navigation"
import { ContactHero } from "@/components/contact-hero"
import { ContactForm } from "@/components/contact-form"
import { ContactMap } from "@/components/contact-map"
import { Footer } from "@/components/footer"
import { locales } from "@/lib/i18n"

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const metadata = {
  title: "Contact - Aszena Invest",
  description:
    "Get in touch with Aszena Invest for expert consultation on Budapest real estate investment opportunities. Contact our experienced team today.",
}

export default function LocalizedContactPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ContactHero />
      <ContactForm />
      <ContactMap />
      <Footer />
    </main>
  )
}
