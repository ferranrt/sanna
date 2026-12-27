import { getPayloadClient } from "@/modules/blog/infrastructure/payload-client"
import type { Post } from "@/modules/blog/domain/post"

export async function getPublishedPosts(limit = 24): Promise<Post[]> {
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
