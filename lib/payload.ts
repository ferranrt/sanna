import { getPayload } from "payload"

import config from "@payload-config"
import type { Category, Media, Post } from "@/payload-types"

export async function getPayloadClient() {
  return getPayload({ config })
}

export async function getPublishedPosts(limit = 24) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: "posts",
      depth: 1,
      limit,
      overrideAccess: false,
      sort: "-publishedAt",
      where: {
        _status: {
          equals: "published",
        },
      },
    })

    return result.docs
  } catch (error) {
    console.error("No s'han pogut carregar els articles del blog", error)
    return []
  }
}

export async function getPublishedPostBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: "posts",
      depth: 2,
      limit: 1,
      overrideAccess: false,
      where: {
        and: [
          {
            slug: {
              equals: slug,
            },
          },
          {
            _status: {
              equals: "published",
            },
          },
        ],
      },
    })

    return result.docs[0] ?? null
  } catch (error) {
    console.error("No s'ha pogut carregar l'article", error)
    return null
  }
}

export function isMedia(
  value: number | Media | null | undefined
): value is Media {
  return Boolean(value && typeof value === "object" && "url" in value)
}

export function isCategory(
  value: number | Category | null | undefined
): value is Category {
  return Boolean(value && typeof value === "object" && "title" in value)
}

export function mediaUrl(url?: string | null) {
  if (!url) return null

  const stripped = url.replace(/\/(?=($|\?|#))/, "")

  try {
    const parsed = stripped.startsWith("http")
      ? new URL(stripped)
      : new URL(stripped, "http://local.invalid")

    if (parsed.pathname.startsWith("/api/media/")) {
      return `${parsed.pathname}${parsed.search}`
    }
  } catch {
    return stripped
  }

  return stripped
}

export function formatPostDate(value?: string | null) {
  if (!value) return null
  return new Intl.DateTimeFormat("ca-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value))
}

export type { Post }
