"use client"

import Link from "next/link"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card"
import { useTranslation } from "@/providers/LanguageProvider"

interface Post {
  id: string
  slug: string
  title: string
  excerpt: string | null
  createdAt: Date
}

export function BlogListClient({ dbPosts }: { dbPosts: Post[] }) {
  const { t } = useTranslation()

  // Generate localized mock posts if DB is empty
  const mockPosts: Post[] = [
    {
      id: "mock-1",
      slug: "mita-on-porssisahko",
      title: t("blog.mock.title"),
      excerpt: t("blog.mock.excerpt"),
      createdAt: new Date(),
    }
  ]

  const displayPosts = dbPosts.length > 0 ? dbPosts : mockPosts

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4 gradient-text">{t("blog.title")}</h1>
          <p className="text-muted-foreground text-lg">
            {t("blog.subtitle")}
          </p>
        </header>

        <div className="grid gap-8">
          {displayPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <Card className="glass-card hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="text-sm text-primary mb-2">
                    {new Date(post.createdAt).toLocaleDateString("fi-FI")}
                  </div>
                  <CardTitle className="text-2xl">{post.title}</CardTitle>
                  <CardDescription className="text-base mt-2">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="text-primary font-medium inline-flex items-center">
                    {t("blog.read_more")}
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 5l7 7-7 7" />
                    </svg>
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
