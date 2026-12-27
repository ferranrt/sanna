import Image from "next/image"
import Link from "next/link"

import {
  formatPostDate,
  isCategory,
  isMedia,
  mediaUrl,
  type Post,
} from "@/modules/blog/domain/post"

export function PostCard({ post }: { post: Post }) {
  const image = isMedia(post.featuredImage) ? post.featuredImage : null
  const src = mediaUrl(image?.url)
  const category = isCategory(post.category) ? post.category : null
  const date = formatPostDate(post.publishedAt)

  return (
    <article className="overflow-hidden rounded-[1.6rem] border border-border bg-card">
      <Link href={`/blog/${post.slug}/`} className="block">
        {src ? (
          <div className="relative aspect-[16/10] bg-muted">
            <Image
              src={src}
              alt={image?.alt || post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        ) : (
          <div className="aspect-[16/10] bg-[linear-gradient(145deg,#ead9c8_0%,#d7b8a6_48%,#c4a090_100%)]" />
        )}
        <div className="p-5">
          <p className="text-xs tracking-[0.18em] text-primary uppercase">
            {[category?.title, date].filter(Boolean).join(" · ") || "Blog"}
          </p>
          <h2 className="mt-2 text-2xl">{post.title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
        </div>
      </Link>
    </article>
  )
}
