"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useTranslations } from "@/hooks/use-translations"
import { Wheat, Tractor, Leaf, TrendingUp, MapPin, Building, Users, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function AgriculturePage() {
  const { t } = useTranslations()

  const features = [
    {
      icon: Tractor,
      title: t("agriculture.features.technology.title"),
      description: t("agriculture.features.technology.description"),
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      icon: Leaf,
      title: t("agriculture.features.sustainability.title"),
      description: t("agriculture.features.sustainability.description"),
      color: "text-emerald-600",
      bgColor: "bg-emerald-100"
    },
    {
      icon: TrendingUp,
      title: t("agriculture.features.returns.title"),
      description: t("agriculture.features.returns.description"),
      color: "text-green-600",
      bgColor: "bg-green-100"
    }
  ]

  // Fallback arrays in case translations are not loaded
  const defaultServices = [
    "Tarım arazisi satın alma ve yönetimi",
    "Modern tarım teknolojileri entegrasyonu",
    "Sürdürülebilir tarım uygulamaları",
    "Ürün çeşitlendirme ve pazar analizi",
    "AB tarım destekleri ve hibeleri",
    "Tarım ekipmanları ve altyapı yatırımları"
  ]

  const defaultBenefits = [
    "AB pazarına yakınlık ve kolay erişim",
    "Kaliteli toprak yapısı ve iklim koşulları",
    "Devlet destekleri ve hibeler",
    "Sürdürülebilir ve uzun vadeli getiri",
    "Düşük risk profili",
    "Çeşitlendirme fırsatı"
  ]

  // Ensure services and benefits are always arrays
  const servicesData = t("agriculture.services.items")
  const benefitsData = t("agriculture.benefits.items")
  
  const services = Array.isArray(servicesData) ? servicesData : defaultServices
  const benefits = Array.isArray(benefitsData) ? benefitsData : defaultBenefits

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/10 to-emerald-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-green-100 rounded-full">
                <Wheat className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
              {t("agriculture.hero.title") || "Tarım Yatırımları"}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              {t("agriculture.hero.subtitle") || "Macaristan'ın verimli topraklarında sürdürülebilir tarım yatırımları ile geleceğe yatırım yapın"}
            </p>
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl">
              {t("common.learnMore") || "Daha Fazla Bilgi"}
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t("agriculture.title") || "Tarım Yatırımları"}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t("agriculture.description") || "Macaristan'ın verimli topraklarında sürdürülebilir tarım yatırımları ile geleceğe yatırım yapın"}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white hover:shadow-xl transition-all duration-300 border-0">
                <CardContent className="p-8 text-center">
                  <div className={`p-3 ${feature.bgColor} rounded-full w-fit mx-auto mb-4`}>
                    <feature.icon className={`h-8 w-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t("agriculture.services.title") || "Tarım Hizmetlerimiz"}</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                <div className="p-2 bg-green-100 rounded-full">
                  <Target className="h-4 w-4 text-green-600" />
                </div>
                <p className="text-gray-700 font-medium">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t("agriculture.benefits.title") || "Tarım Yatırımlarının Avantajları"}</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-emerald-50 rounded-lg">
                <div className="p-2 bg-emerald-100 rounded-full">
                  <MapPin className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="text-gray-700 font-medium">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Tarım Yatırımlarında Fırsatları Keşfedin</h2>
          <p className="text-green-100 mb-8 max-w-2xl mx-auto">
            Macaristan'ın verimli topraklarında sürdürülebilir tarım yatırımları ile geleceğinizi güvence altına alın.
          </p>
          <Button size="lg" variant="secondary" className="px-8 py-3 rounded-xl">
            {t("common.contactUs") || "İletişime Geçin"}
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
