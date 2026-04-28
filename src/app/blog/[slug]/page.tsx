import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { Metadata } from "next"
import { MockBlogPostClient } from "@/components/blog/MockBlogPostClient"


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = await prisma.post.findUnique({ where: { slug } })
  if (!post) return { title: "Blogi - Sähköhinta" }
  
  return {
    title: `${post.title} - Sähköhinta.fi`,
    description: post.excerpt || post.title,
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  let post = null
  try {
    post = await prisma.post.findUnique({ 
      where: { slug }
    })
  } catch (e) {
    console.error("Database error in blog post:", e)
  }

  if (!post || !post.isPublished) {
    // For MVP demo purposes, if not found in DB, show a mock post
    if (slug === "mita-on-porssisahko") {
      return <MockBlogPostClient />
    }
    notFound()
  }

  return (
    <article className="max-w-3xl mx-auto py-10">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{post.title}</h1>
        {post.excerpt && <p className="text-xl text-gray-600 dark:text-gray-400 italic">{post.excerpt}</p>}
      </header>
      
      {post.coverImage && (
        <img 
          src={post.coverImage} 
          alt={post.title} 
          className="w-full h-64 object-cover rounded-2xl mb-8 shadow-lg"
        />
      )}

      <div 
        className="prose prose-blue dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  )
}
