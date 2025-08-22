"use client"

import { useTranslations } from "@/hooks/use-translations"
import { Calendar, Tag, ArrowRight } from "lucide-react"

export function BlogSection() {
  const { t } = useTranslations()

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-primary to-accent rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-10 left-10 w-48 h-48 bg-gradient-to-br from-accent to-primary rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 font-serif">{t("blog.title")}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t("blog.subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t("blog.posts").map((post: any, index: number) => (
            <article
              key={index}
              className="group bg-card rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-border/50 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary via-accent to-primary relative overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Tag className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                {/* Category and Date */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                    {post.category}
                  </span>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {post.date}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300 font-serif">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>

                {/* Read More */}
                <div className="flex items-center text-primary font-medium group-hover:text-accent transition-colors duration-300">
                  <span>{t("blog.readMore")}</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
