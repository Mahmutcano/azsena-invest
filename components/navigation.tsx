"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import Image from "next/image"

export function Navigation() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const getLocalizedPath = (path: string) => {
    return locale === "tr" ? path : `/${locale}${path}`
  }

  const navItems = [
    { href: "/about", label: t("nav.about") },
    { href: "/development", label: t("nav.development") },
    { href: "/management", label: t("nav.management") },
    { href: "/agriculture", label: t("nav.agriculture") },
    { href: "/blog", label: t("nav.blog") },
    { href: "/contact", label: t("nav.contact") },
  ]

  return (
    <nav
      className={`border-b border-border/40 backdrop-blur-md supports-[backdrop-filter]:bg-card/80 sticky top-0 z-50 transition-all duration-300 ${isScrolled ? "bg-card/95 shadow-lg shadow-primary/10" : "bg-card/80"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href={getLocalizedPath("/")} className="flex items-center gap-3 group">
            <div className="relative">
              <Image
                src="/assets/logo.png"
                alt="Aszena Invest Logo"
                width={80}
                height={16}
                className="group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={getLocalizedPath(item.href)}
                className={`text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 relative group animate-fade-in-down delay-${index * 100}`}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Button
              asChild
              className="hidden md:flex hover:scale-105 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
            >
              <Link href={getLocalizedPath("/contact")}>{t("common.contactUs")}</Link>
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border/40 bg-card/95 backdrop-blur-md animate-slide-down">
            <div className="py-4 space-y-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={getLocalizedPath(item.href)}
                  className={`block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-300 animate-fade-in-up delay-${index * 50}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-4 pt-2">
                <Button asChild className="w-full">
                  <Link href={getLocalizedPath("/contact")} onClick={() => setIsMobileMenuOpen(false)}>
                    {t("common.contactUs")}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
