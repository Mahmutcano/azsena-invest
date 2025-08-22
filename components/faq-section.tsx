"use client"

import { useState } from "react"
import { useTranslations } from "@/hooks/use-translations"
import { ChevronDown, ChevronUp } from "lucide-react"

export function FaqSection() {
  const { t } = useTranslations()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-gradient-to-br from-background to-card relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full blur-2xl animate-bounce-slow"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-accent rounded-full blur-2xl animate-bounce-slow"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">{t("faq.title")}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t("faq.subtitle")}</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {t("faq.questions").map((faq: any, index: number) => (
            <div
              key={index}
              className="mb-4 bg-card/80 backdrop-blur-sm rounded-2xl shadow-lg border border-border/50 overflow-hidden transition-all duration-300 hover:shadow-xl"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-primary/5 transition-colors duration-300 group"
              >
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0 ml-4">
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-primary transition-transform duration-300" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                  )}
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-8 pb-6">
                  <div className="w-full h-px bg-gradient-to-r from-primary/20 to-accent/20 mb-4"></div>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
