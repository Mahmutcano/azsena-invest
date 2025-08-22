"use client"

import { useTranslations } from "@/hooks/use-translations"
import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Search, FileCheck, Presentation, MapPin, Building } from "lucide-react"

export function DevelopmentSummary() {
  const { t } = useTranslations()

  const iconMap = {
    0: Search,
    1: Target,
    2: FileCheck,
    3: Presentation,
  }

  return (
    <section className="py-20 bg-gradient-to-br from-background to-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-foreground font-serif">{t("developmentSummary.title")}</h2>
              <p className="text-xl text-primary font-medium">{t("developmentSummary.subtitle")}</p>
              <p className="text-lg text-muted-foreground leading-relaxed">{t("developmentSummary.description")}</p>
              
              {/* Additional detailed content */}
              <div className="space-y-4 mt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Off-Market Fırsatlar</h4>
                    <p className="text-sm text-muted-foreground">Kamuya açık olmayan nadir gayrimenkul fırsatlarını tespit ediyoruz.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Building className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Stratejik Lokasyonlar</h4>
                    <p className="text-sm text-muted-foreground">Doğru lokasyonda doğru fırsatı bulma konusunda uzmanız.</p>
                  </div>
                </div>
              </div>
            </div>

            <Button
              size="lg"
              className="group bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              {t("developmentSummary.cta")}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {(t("developmentSummary.features") as string[]).map((feature, index) => {
              const Icon = iconMap[index as keyof typeof iconMap]
              return (
                <div
                  key={index}
                  className="bg-card/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-border/50"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="font-medium text-foreground text-sm">{feature}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
