import { BlogHero } from "@/components/blog-hero"
import { BlogGrid } from "@/components/blog-grid"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface BlogPageProps {
  params: {
    locale: string
  }
}

export default function BlogPage({ params }: BlogPageProps) {
  return (
    <main className="min-h-screen">
      <Navigation />
      <BlogHero locale={params.locale} />
      <BlogGrid locale={params.locale} />
      <Footer />
    </main>
  )
}
