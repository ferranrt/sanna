import Image from "next/image"
import Link from "next/link"

import {
  formatPostDate,
  isCategory,
  isMedia,
  mediaUrl,
  type Post,
} from "@/modules/blog/domain/post"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"

export function PostCard({ post }: { post: Post }) {
  const image = isMedia(post.featuredImage) ? post.featuredImage : null
  const src = mediaUrl(image?.url)
  const category = isCategory(post.category) ? post.category : null
  const date = formatPostDate(post.publishedAt)

  return (
    <Card className="h-full gap-0 py-0">
      <Link href={`/blog/${post.slug}/`} className="flex h-full flex-col">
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
        <CardHeader className="pt-5">
          <p className="text-xs tracking-[0.18em] text-primary uppercase">
            {[category?.title, date].filter(Boolean).join(" · ") || "Blog"}
          </p>
          <CardTitle>
            <h2 className="text-2xl">{post.title}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-5">
          <CardDescription className="text-sm leading-relaxed">
            {post.excerpt}
          </CardDescription>
        </CardContent>
      </Link>
    </Card>
  )
}
