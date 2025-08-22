import { BlogPostContent } from "@/components/blog-post-content"

interface LocalizedBlogPostPageProps {
  params: {
    locale: string
    slug: string
  }
}

export default function LocalizedBlogPostPage({ params }: LocalizedBlogPostPageProps) {
  return <BlogPostContent postId={params.slug} locale={params.locale} />
}
