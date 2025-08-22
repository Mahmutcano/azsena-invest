"use client"

import { MessageCircle } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"

export default function WhatsAppFloat() {
  const { t } = useTranslations()

  const phoneNumber = "+36301234567" // Replace with actual WhatsApp number
  const message = encodeURIComponent(t("whatsapp.message"))
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-bounce-slow"
        title={t("whatsapp.tooltip")}
      >
        {/* WhatsApp Icon */}
        <MessageCircle className="w-7 h-7 group-hover:scale-110 transition-transform duration-300" />

        {/* Pulse Animation */}
        <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></div>

        {/* Tooltip */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          {t("whatsapp.tooltip")}
          <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
        </div>
      </a>
    </div>
  )
}
