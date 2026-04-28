import { prisma } from "@/lib/prisma"
import { BlogListClient } from "@/components/blog/BlogListClient"

export const metadata = {
  title: "Blogi - Sähkön hinta ja energiansäästövinkit",
  description: "Lue uusimmat uutiset sähkömarkkinoilta, vinkkejä sähkölaskun pienentämiseen ja oppaita pörssisähkön käyttöön.",
}

export default async function BlogIndexPage() {
  let posts: any[] = []
  try {
    posts = await prisma.post.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
    })
  } catch (e) {
    console.error("Database error in blog index:", e)
  }

  return <BlogListClient dbPosts={posts} />
}
