"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { usePathname } from "next/navigation"
import { MapPin, FileText, Users, Presentation, HeadphonesIcon } from "lucide-react"

export function DevelopmentServices() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)

  const servicesData = t("development.services.items") as string[]
  const services = Array.isArray(servicesData) ? servicesData : [
    "Off-market fırsat tespiti",
    "Lokasyon analizi ve seçimi", 
    "Fizibilite çalışmaları ve pazar araştırması",
    "İzin ve ruhsat yönetimi",
    "Tasarım ve planlama koordinasyonu"
  ]

  const serviceDetails = [
    {
      icon: MapPin,
      description: t("development.services.descriptions.0") || "Geniş ağımız aracılığıyla kamuya açık olmayan özel mülkleri tespit ediyoruz.",
    },
    {
      icon: FileText,
      description: t("development.services.descriptions.1") || "Proje uygulanabilirliğini sağlamak için kapsamlı pazar araştırması ve finansal modelleme.",
    },
    {
      icon: Users,
      description: t("development.services.descriptions.2") || "Geliştirme süreci boyunca düzenleyici onayları ve paydaş ilişkilerini yönetiyoruz.",
    },
    {
      icon: Presentation,
      description: t("development.services.descriptions.3") || "Kalifiye yatırımcılara ve ortaklara fırsatların profesyonel sunumu.",
    },
    {
      icon: HeadphonesIcon,
      description: t("development.services.descriptions.4") || "Tüm geliştirme yaşam döngüsü boyunca uzman rehberlik.",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
            {t("development.services.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("development.services.subtitle") || "Tespit aşamasından yatırımcı sunumuna kadar kapsamlı proje geliştirme hizmetleri"}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 5).map((service, index) => {
            const IconComponent = serviceDetails[index]?.icon
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    {IconComponent && <IconComponent className="h-6 w-6 text-primary" />}
                  </div>
                  <h3 className="font-semibold mb-3">{service}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{serviceDetails[index]?.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
