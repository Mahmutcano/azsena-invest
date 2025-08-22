"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { usePathname } from "next/navigation"
import { Building, DollarSign, FileText, Shield, Users, Settings, TrendingUp } from "lucide-react"

export function ManagementServices() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)

  const services = [
    {
      icon: Building,
      title: t("management.services.0"),
      description: "Establishing optimal legal structures and partnership frameworks for maximum efficiency.",
    },
    {
      icon: DollarSign,
      title: t("management.services.1"),
      description: "Comprehensive financial planning and tax optimization strategies for international investors.",
    },
    {
      icon: FileText,
      title: t("management.services.2"),
      description: "Expert navigation of Hungarian planning and zoning regulations and requirements.",
    },
    {
      icon: Shield,
      title: t("management.services.3"),
      description: "Complete permit and licensing management throughout the project lifecycle.",
    },
    {
      icon: Users,
      title: t("management.services.4"),
      description: "Curated network of top architects, contractors, and specialized solution providers.",
    },
    {
      icon: Settings,
      title: t("management.services.5"),
      description: "End-to-end coordination ensuring seamless project execution and delivery.",
    },
    {
      icon: TrendingUp,
      title: t("management.services.6"),
      description: "Strategic optimization of budget, timeline, and quality to maximize investment returns.",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Comprehensive Management Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Full-service project management ensuring optimal outcomes for every investment
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
