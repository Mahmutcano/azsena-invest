"use client"

import { useTranslations } from "@/hooks/use-translations"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"

interface BlogGridProps {
  locale?: string
}

export function BlogGrid({ locale = "tr" }: BlogGridProps) {
  const { t } = useTranslations(locale)
  const blogPosts = t("blog.posts") as any[]

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Piyasa Analizi":
      case "Market Analysis":
        return "bg-blue-100 text-blue-800"
      case "Yatırım Rehberi":
      case "Investment Guide":
        return "bg-green-100 text-green-800"
      case "Haberler":
      case "News":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={`/placeholder.svg?height=240&width=400&query=${post.title}`}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>5 dk</span>
                  </div>
                </div>

                <h3 className="text-xl font-serif font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors duration-300">
                  {post.title}
                </h3>

                <p className="text-slate-600 mb-4 line-clamp-3">{post.excerpt}</p>

                <Button
                  variant="ghost"
                  className="group/btn p-0 h-auto font-medium text-primary hover:text-primary-dark"
                  asChild
                >
                  <Link href={`/blog/${post.slug}`}>
                    {t("blogPage.readMore")}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
