"use client"

import { useTranslations } from "@/hooks/use-translations"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface BlogPostContentProps {
  postId: string
  locale?: string
}

export function BlogPostContent({ postId, locale = "tr" }: BlogPostContentProps) {
  const { t } = useTranslations(locale)
  const blogPosts = t("blog.posts") as any[]

  const post = blogPosts.find((p) => p.slug === postId || p.id.toString() === postId)

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Blog yazısı bulunamadı</h1>
          <Button asChild>
            <Link href="/blog">Blog'a Dön</Link>
          </Button>
        </div>
      </div>
    )
  }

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
    <article className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary to-primary-dark text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button variant="ghost" className="text-white hover:bg-white/20 mb-6" asChild>
            <Link href="/blog">
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t("blogPage.backToBlog")}
            </Link>
          </Button>

          <div className="mb-6">
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)} bg-white/90`}
            >
              {post.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-6 text-white/90">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div
            className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-slate-900 prose-p:text-slate-700 prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-500">
                {t("blogPage.publishedBy")} <span className="font-medium text-slate-900">{post.author}</span>
              </div>
              <Button asChild>
                <Link href="/contact">{t("blogPage.contactUs")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
