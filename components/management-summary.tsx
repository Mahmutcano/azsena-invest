"use client"

import { useTranslations } from "@/hooks/use-translations"
import { Button } from "@/components/ui/button"
import { ArrowRight, DollarSign, Building, ClipboardCheck, Users } from "lucide-react"

export function ManagementSummary() {
  const { t } = useTranslations()

  const iconMap = {
    0: DollarSign,
    1: Building,
    2: ClipboardCheck,
    3: Users,
  }

  return (
    <section className="py-20 bg-gradient-to-br from-card to-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4 order-2 lg:order-1">
            {(t("managementSummary.features") as string[]).map((feature, index) => {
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
                  <p className="font-medium text-foreground">{feature}</p>
                </div>
              )
            })}
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-foreground font-serif">{t("managementSummary.title")}</h2>
              <p className="text-xl text-primary font-medium">{t("managementSummary.subtitle")}</p>
              <p className="text-lg text-muted-foreground leading-relaxed">{t("managementSummary.description")}</p>
            </div>

            <Button
              size="lg"
              className="group bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              {t("managementSummary.cta")}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
