import type { MetadataRoute } from "next"

import { site } from "@/lib/site"

const routes = [
  "/",
  "/tractaments/",
  "/tractaments/benestar/",
  "/tractaments/cosmetica/",
  "/tractaments/rituals-i-events/",
  "/sobre-nosaltres/",
  "/contacta/",
  "/aviso-legal/",
  "/politica-de-privacidad/",
  "/politica-de-cookies/",
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route === "/" ? "/" : route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/tractaments") ? 0.8 : 0.6,
  }))
}
