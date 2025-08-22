"use client"

import { useTranslations } from "@/hooks/use-translations"
import { getLocaleFromPathname } from "@/lib/i18n"
import { usePathname } from "next/navigation"
import { Building2, Calendar, Trophy, Users } from "lucide-react"

export function AboutHero() {
  const pathname = usePathname()
  const locale = getLocaleFromPathname(pathname)
  const { t } = useTranslations(locale)

  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(81,113,240,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(81,113,240,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/80 backdrop-blur-sm border border-primary/20 rounded-full shadow-lg">
                <Building2 className="h-5 w-5 text-primary" />
                <span className="text-primary font-semibold tracking-wide text-sm">About Aszena Invest</span>
              </div>

              <h1 className="font-serif text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-slate-900 via-primary to-accent bg-clip-text text-transparent">
                  {t("about.title")}
                </span>
              </h1>

              <p className="text-2xl text-primary font-semibold">{t("about.subtitle")}</p>
              <p className="text-xl text-slate-600 leading-relaxed font-medium">{t("about.description")}</p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="group hover:scale-105 transition-all duration-300">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-primary/10 shadow-xl hover:shadow-2xl hover:border-primary/30 transition-all duration-300">
                  <Calendar className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                    2010
                  </div>
                  <div className="text-slate-600 font-medium">Founded</div>
                </div>
              </div>
              <div className="group hover:scale-105 transition-all duration-300">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-primary/10 shadow-xl hover:shadow-2xl hover:border-primary/30 transition-all duration-300">
                  <Trophy className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                    30+
                  </div>
                  <div className="text-slate-600 font-medium">Years Experience</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative group">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500">
                <img
                  src="/placeholder.svg?height=600&width=800"
                  alt="Professional business meeting at Aszena Invest office with Budapest city view"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 mix-blend-overlay"></div>
              </div>

              <div className="absolute top-4 left-4 w-32 h-24 rounded-xl overflow-hidden shadow-xl border-2 border-white/50 hover:scale-110 transition-all duration-300">
                <img
                  src="/placeholder.svg?height=200&width=300"
                  alt="Aszena Invest professional team"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -top-6 -right-6 bg-gradient-to-br from-primary to-accent text-white rounded-2xl p-6 shadow-xl animate-float hover:scale-110 transition-all duration-300">
                <div className="text-center">
                  <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-white/20 flex items-center justify-center">
                    <Building2 className="h-4 w-4 text-white" />
                  </div>
                  <div className="text-lg font-bold">Since</div>
                  <div className="text-2xl font-bold">2010</div>
                </div>
              </div>

              <div className="absolute bottom-1/4 -left-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-primary/10 animate-float delay-2000 hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden">
                    <img
                      src="/placeholder.svg?height=80&width=80"
                      alt="Achievement award"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">Excellence</div>
                    <div className="text-xs text-slate-600">Award Winner</div>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 -right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-primary/10 animate-float delay-1500 hover:scale-105 transition-all duration-300">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-xs font-bold text-slate-900">500+</div>
                    <div className="text-xs text-slate-600">Happy Clients</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
