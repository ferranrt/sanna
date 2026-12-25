import type { MetadataRoute } from "next"

import { getPublishedPosts } from "@/lib/payload"
import { site } from "@/lib/site"

const routes = [
  "/",
  "/tractaments/",
  "/tractaments/benestar/",
  "/tractaments/cosmetica/",
  "/tractaments/rituals-i-events/",
  "/sobre-nosaltres/",
  "/blog/",
  "/contacta/",
  "/aviso-legal/",
  "/politica-de-privacidad/",
  "/politica-de-cookies/",
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts(100)

  return [
    ...routes.map((route) => ({
      url: `${site.url}${route === "/" ? "/" : route}`,
      lastModified: new Date(),
      changeFrequency:
        route === "/" || route === "/blog/"
          ? ("weekly" as const)
          : ("monthly" as const),
      priority:
        route === "/" ? 1 : route.startsWith("/tractaments") ? 0.8 : 0.6,
    })),
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}/`,
      lastModified: post.updatedAt ? new Date(post.updatedAt) : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
