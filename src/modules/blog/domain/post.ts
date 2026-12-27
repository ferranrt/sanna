import type { Category, Media, Post } from "@payload-types"

export type { Post }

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
