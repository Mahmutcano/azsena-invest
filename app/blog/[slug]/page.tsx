import { BlogPostContent } from "@/components/blog-post-content"

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return <BlogPostContent postId={params.slug} />
}
