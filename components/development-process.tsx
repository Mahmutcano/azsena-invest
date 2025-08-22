"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Search, FileCheck, Users, Presentation } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { usePathname } from "next/navigation"

export function DevelopmentProcess() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)

  const stepsData = t("development.process.steps") as any[]
  const steps = Array.isArray(stepsData) ? stepsData : [
    {
      title: "Lokasyon Tespiti",
      description: "Geniş ağımız ve pazar bilgimiz aracılığıyla off-market ve nadir lokasyonları tespit ediyoruz."
    },
    {
      title: "Fizibilite Analizi",
      description: "Her fırsat için detaylı pazar analizi, finansal modelleme ve düzenleyici değerlendirme."
    },
    {
      title: "İzin ve İlişkiler",
      description: "Tüm düzenleyici onayları yönetiyor ve önemli paydaş ilişkilerini sürdürüyoruz."
    },
    {
      title: "Yatırımcı Sunumu",
      description: "Doğrulanmış fırsatların kalifiye yatırımcı ağımıza profesyonel sunumu."
    }
  ]

  const stepIcons = [Search, FileCheck, Users, Presentation]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
            {t("development.process.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("development.process.subtitle") || "Premium gayrimenkul fırsatlarını tespit etmek ve geliştirmek için sistematik yaklaşım"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = stepIcons[index]
            return (
              <Card key={index} className="border-0 shadow-lg relative">
                <CardContent className="p-6 text-center">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {(index + 1).toString().padStart(2, '0')}
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 mt-4">
                    {IconComponent && <IconComponent className="h-6 w-6 text-primary" />}
                  </div>
                  <h3 className="font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
