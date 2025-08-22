"use client"

import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Target } from "lucide-react"

export function ManagementHero() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)

  const getLocalizedPath = (path: string) => {
    return locale === "tr" ? path : `/${locale}${path}`
  }

  return (
    <section className="relative bg-gradient-to-br from-slate-50 to-blue-50/30 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                {t("management.title")}
              </h1>
              <p className="text-xl text-primary font-medium">{t("management.subtitle")}</p>
              <p className="text-lg text-muted-foreground leading-relaxed">{t("management.description")}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border">
              <div className="flex items-center gap-3 mb-3">
                <Target className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">{t("management.goal.title")}</h3>
              </div>
              <p className="text-muted-foreground">{t("management.goal.description")}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="gap-2">
                <Link href={getLocalizedPath("/contact")}>
                  {t("common.contactUs")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={getLocalizedPath("/development")}>{t("common.learnMore")}</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img
                src="/placeholder.svg?height=600&width=800"
                alt="Project management"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-lg border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
