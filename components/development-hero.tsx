"use client"

import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight, Search, Target } from "lucide-react"

export function DevelopmentHero() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "3s" }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-primary/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-accent/10 rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/80 backdrop-blur-sm border border-primary/20 rounded-full shadow-lg">
                <Target className="h-5 w-5 text-primary" />
                <span className="text-primary font-semibold tracking-wide text-sm">
                  {t("development.title")}
                </span>
              </div>

              <h1 className="font-serif text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-slate-900 via-primary to-accent bg-clip-text text-transparent">
                  {t("development.title")}
                </span>
              </h1>

              <p className="text-2xl text-primary font-semibold">{t("development.subtitle")}</p>
              <p className="text-xl text-slate-600 leading-relaxed font-medium">{t("development.description")}</p>
            </div>

            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-primary/10 hover:shadow-2xl hover:border-primary/30 transition-all duration-300 group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Search className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-xl text-slate-900">{t("development.approach.title")}</h3>
              </div>
              <p className="text-slate-600 text-lg leading-relaxed">{t("development.approach.description")}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105">
                {t("common.learnMore")}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="group border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105">
                {t("common.contactUs")}
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl"></div>
            <div className="relative bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-primary/20">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-slate-900">
                      {t("development.targetMarket.title")}
                    </h4>
                    <p className="text-slate-600">{t("development.targetMarket.description")}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-xl">
                    <div className="text-2xl font-bold text-primary mb-1">150+</div>
                    <div className="text-sm text-slate-600">
                      {t("statistics.totalProjects")}
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-accent/10 to-primary/10 p-4 rounded-xl">
                    <div className="text-2xl font-bold text-accent mb-1">€50M+</div>
                    <div className="text-sm text-slate-600">
                      {t("statistics.totalValue")}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-slate-700">
                      {t("development.services.items.0")}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-slate-700">
                      {t("development.services.items.1")}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-slate-700">
                      {t("development.services.items.2")}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-slate-700">
                      {t("development.services.items.3")}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-slate-700">
                      {t("development.services.items.4")}
                    </span>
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
