"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { usePathname } from "next/navigation"
import { Globe, Flag, Building } from "lucide-react"

export function TargetMarket() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)

  const markets = [
    {
      icon: Flag,
      title: t("targetMarket.turkey.title") || "Türkiye",
      description: t("targetMarket.turkey.description") || "Avrupa gayrimenkul fırsatları arayan Türk yatırımcılarla güçlü ortaklıklar.",
      flag: "🇹🇷",
    },
    {
      icon: Globe,
      title: t("targetMarket.arab.title") || "Arap Bölgesi",
      description: t("targetMarket.arab.description") || "Orta Doğu ve Kuzey Afrika'dan yatırımcılarla kurulmuş ilişkiler.",
      flag: "🌍",
    },
    {
      icon: Building,
      title: t("targetMarket.hungary.title") || "Macaristan",
      description: t("targetMarket.hungary.description") || "Budapeşte pazarına aşina yerel ortaklıklar ve iç yatırımcılar.",
      flag: "🇭🇺",
    },
  ]

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
            {t("development.targetMarket.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("development.targetMarket.description")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {markets.map((market, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="text-4xl mb-4">{market.flag}</div>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <market.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-4">{market.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{market.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
