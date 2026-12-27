import { getPayloadClient } from "@/modules/blog/infrastructure/payload-client"
import type { Post } from "@/modules/blog/domain/post"

export async function getPublishedPostBySlug(
  slug: string
): Promise<Post | null> {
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
