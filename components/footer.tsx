"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"

export function Footer() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)

  const getLocalizedPath = (path: string) => {
    return locale === "tr" ? path : `/${locale}${path}`
  }

  return (
    <footer className="bg-gradient-to-br from-gray-50 to-blue-50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center">
              <Image
                src="/assets/logo.png"
                alt="Aszena Invest Logo"
                width={80}
                height={16}
                className="group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Professional real estate investment and development company in Budapest, Hungary.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Navigation</h3>
            <div className="space-y-2">
              <Link
                href={getLocalizedPath("/about")}
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                {t("nav.about")}
              </Link>
              <Link
                href={getLocalizedPath("/development")}
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                {t("nav.development")}
              </Link>
              <Link
                href={getLocalizedPath("/management")}
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                {t("nav.management")}
              </Link>
              <Link
                href={getLocalizedPath("/contact")}
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                {t("nav.contact")}
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">{t("contact.title")}</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{t("contact.info.address")}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>{t("contact.info.email")}</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>{t("contact.info.phone")}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Legal</h3>
            <div className="space-y-2">
              <Link href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 Aszena Invest. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
