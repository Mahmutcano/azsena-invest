"use client"

import { useTranslations } from "@/hooks/use-translations"
import { TrendingUp, Users, Building } from "lucide-react"
import { useEffect, useState, useRef } from "react"

function useCountAnimation(end: number, duration = 4000) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return { count, ref }
}

export function StatisticsSection() {
  const { t } = useTranslations()

  const projectsCount = useCountAnimation(150, 4000)
  const investorsCount = useCountAnimation(500, 5000)
  const valueCount = useCountAnimation(50, 4500)

  const stats = [
    {
      icon: Building,
      label: t("statistics.totalProjects"),
      value: `${projectsCount.count}+`,
      ref: projectsCount.ref,
      accent: "from-primary/20 to-accent/20",
    },
    {
      icon: Users,
      label: t("statistics.totalInvestors"),
      value: `${investorsCount.count}+`,
      ref: investorsCount.ref,
      accent: "from-accent/20 to-primary/20",
    },
    {
      icon: TrendingUp,
      label: t("statistics.totalValue"),
      value: `€${valueCount.count}M+`,
      ref: valueCount.ref,
      accent: "from-primary/20 to-accent/20",
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-background via-card to-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 right-20 w-40 h-40 bg-accent rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "3s" }}
        ></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-primary/10 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-accent/10 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent mb-4 font-serif">
            {t("statistics.title")}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t("statistics.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={stat.ref}
              className="group relative bg-card/50 backdrop-blur-xl rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-700 hover:-translate-y-3 border border-border/50 hover:border-primary/30 hover:bg-card/80"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 border border-primary/20">
                <stat.icon className="w-8 h-8 text-primary group-hover:text-accent transition-colors duration-300" />
              </div>

              <div className="relative z-10">
                <div className="text-4xl font-bold text-foreground mb-2 font-serif group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-medium group-hover:text-foreground transition-colors duration-300">
                  {stat.label}
                </div>
              </div>

              <div className="absolute top-0 left-0 w-full h-full rounded-2xl bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -skew-x-12 group-hover:animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
