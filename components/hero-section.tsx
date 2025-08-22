"use client"

import { Button } from "@/components/ui/button"
import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { ArrowRight, MapPin, Sparkles, TrendingUp, Award, Users } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const getLocalizedPath = (path: string) => {
    return locale === "tr" ? path : `/${locale}${path}`
  }

  return (
    <section className="relative bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-spin-slow"></div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(81,113,240,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(81,113,240,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>

        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-20 w-4 h-4 bg-primary/30 rounded-full animate-float"></div>
        <div className="absolute top-40 right-32 w-6 h-6 bg-accent/30 rotate-45 animate-float delay-500"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-primary/40 rounded-full animate-bounce-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className={`space-y-10 transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-card/80 backdrop-blur-sm border border-primary/20 rounded-full shadow-lg">
                <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                <span className="text-primary font-semibold tracking-wide text-sm bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Premium Investment Solutions
                </span>
              </div>

              <h1 className="font-serif text-5xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                  {t("home.hero.title")}
                </span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl animate-fade-in-up delay-300 font-medium">
                {t("home.hero.subtitle")}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-500">
              <Button
                asChild
                size="lg"
                className="gap-3 group hover:scale-105 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 bg-gradient-to-r from-primary to-accent text-white border-0 px-8 py-4 text-lg"
              >
                <Link href={getLocalizedPath("/contact")}>
                  {t("home.hero.cta")}
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="hover:scale-105 transition-all duration-300 hover:bg-primary/10 bg-card/80 backdrop-blur-sm border-primary/30 px-8 py-4 text-lg font-medium"
              >
                <Link href={getLocalizedPath("/about")}>{t("common.learnMore")}</Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 animate-fade-in-up delay-700">
              {[
                { value: "30+", label: t("common.years"), icon: Award, delay: "delay-100" },
                { value: "50+", label: t("common.projects"), icon: TrendingUp, delay: "delay-200" },
                { value: "200+", label: t("common.investors"), icon: Users, delay: "delay-300" },
              ].map((stat, index) => (
                <div key={index} className={`group hover:scale-110 transition-all duration-300 ${stat.delay}`}>
                  <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-primary/10 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300">
                    <stat.icon className="h-8 w-8 text-primary mb-3 group-hover:scale-110 transition-transform duration-300" />
                    <div className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-count-up">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`relative transform transition-all duration-1000 delay-300 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 hover:scale-105 transition-all duration-700 shadow-2xl hover:shadow-3xl group">
                <img
                  src="/placeholder.svg?height=600&width=800"
                  alt="Budapest cityscape with Parliament building and Danube river"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 mix-blend-overlay"></div>
              </div>

              <div className="absolute top-4 left-4 w-32 h-24 rounded-xl overflow-hidden shadow-xl border-2 border-card/50 hover:scale-110 transition-all duration-300">
                <img
                  src="/placeholder.svg?height=200&width=300"
                  alt="Luxury apartment interior"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Enhanced floating cards */}
              <div className="absolute -bottom-8 -left-8 bg-card/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-primary/10 hover:shadow-3xl transition-all duration-300 hover:-translate-y-2 animate-float">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full animate-ping"></div>
                  </div>
                  <div>
                    <div className="font-bold text-lg text-foreground">Budapest</div>
                    <div className="text-sm text-muted-foreground font-medium">Prime Location</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-6 right-6 w-16 h-16 bg-card/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-xl animate-bounce-slow border border-primary/20">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>

              <div className="absolute top-1/2 -right-6 bg-gradient-to-br from-accent to-primary text-white rounded-2xl p-4 shadow-xl animate-float delay-1000 hover:scale-110 transition-all duration-300">
                <div className="text-center">
                  <div className="w-8 h-8 mx-auto mb-2 rounded-full overflow-hidden">
                    <img
                      src="/placeholder.svg?height=50&width=50"
                      alt="Investment"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-lg font-bold">€2.5M+</div>
                  <div className="text-xs opacity-90">Invested</div>
                </div>
              </div>

              <div className="absolute bottom-1/4 -left-4 bg-card/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-primary/10 animate-float delay-2000 hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg overflow-hidden">
                    <img
                      src="/placeholder.svg?height=80&width=80"
                      alt="Property"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground">150+ Projects</div>
                    <div className="text-xs text-muted-foreground">Completed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
