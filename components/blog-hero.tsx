"use client"

import { useTranslations } from "@/hooks/use-translations"

interface BlogHeroProps {
  locale?: string
}

export function BlogHero({ locale = "tr" }: BlogHeroProps) {
  const { t } = useTranslations(locale)

  return (
    <section className="relative py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-white/20 rounded-full animate-float delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white/20 rounded-full animate-float delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">{t("blogPage.title")}</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">{t("blogPage.subtitle")}</p>
        </div>
      </div>
    </section>
  )
}
