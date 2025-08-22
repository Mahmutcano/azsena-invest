"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { usePathname } from "next/navigation"
import { Award, MapPin, Users, TrendingUp } from "lucide-react"
import { useEffect, useState } from "react"

export function FeaturesSection() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("features-section")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const features = [
    {
      icon: Award,
      title: t("home.features.experience.title"),
      description: t("home.features.experience.description"),
      gradient: "from-amber-500/10 to-orange-500/10",
      iconColor: "text-amber-600",
    },
    {
      icon: MapPin,
      title: t("home.features.location.title"),
      description: t("home.features.location.description"),
      gradient: "from-blue-500/10 to-cyan-500/10",
      iconColor: "text-blue-600",
    },
    {
      icon: Users,
      title: t("home.features.expertise.title"),
      description: t("home.features.expertise.description"),
      gradient: "from-purple-500/10 to-pink-500/10",
      iconColor: "text-purple-600",
    },
  ]

  return (
    <section
      id="features-section"
      className="py-20 bg-gradient-to-b from-card to-amber-50 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-gradient-to-r from-primary/10 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gradient-to-l from-accent/10 to-transparent rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="h-6 w-6 text-primary animate-pulse" />
            <span className="text-primary font-semibold tracking-wide uppercase text-sm">Why Choose Us</span>
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text">
            Why Choose Aszena Invest
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Professional real estate investment services with decades of market expertise
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 bg-gradient-to-br ${feature.gradient} backdrop-blur-sm transform ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-8 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div
                  className={`w-16 h-16 bg-gradient-to-br from-card to-secondary rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 relative z-10`}
                >
                  <feature.icon
                    className={`h-8 w-8 ${feature.iconColor} group-hover:scale-110 transition-transform duration-300`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full scale-0 group-hover:scale-150 transition-transform duration-500 -z-10"></div>
                </div>

                <h3 className="font-serif text-xl font-semibold mb-4 group-hover:text-primary transition-colors duration-300 relative z-10">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300 relative z-10">
                  {feature.description}
                </p>

                <div className="absolute top-4 right-4 w-2 h-2 bg-primary/30 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-accent/30 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
