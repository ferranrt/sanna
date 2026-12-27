import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

import { CtaBand } from "@/modules/site/ui/cta-band"
import { PostRichText } from "@/modules/blog/ui/rich-text"
import { getPublishedPostBySlug } from "@/modules/blog/application/get-published-post-by-slug"
import { getPublishedPosts } from "@/modules/blog/application/get-published-posts"
import {
  formatPostDate,
  isCategory,
  isMedia,
  mediaUrl,
} from "@/modules/blog/domain/post"

type Args = {
  params: Promise<{
    slug: string
  }>
}

export const revalidate = 60

export async function generateStaticParams() {
  const posts = await getPublishedPosts(100)
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const post = await getPublishedPostBySlug(slug)

  if (!post) {
    return {
      title: "Article no trobat",
    }
  }

  const image = isMedia(post.featuredImage)
    ? mediaUrl(post.featuredImage.url)
    : null

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: image ? [{ url: image }] : undefined,
    },
  }
}

export default async function BlogPostPage({ params }: Args) {
  const { slug } = await params
  const post = await getPublishedPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const image = isMedia(post.featuredImage) ? post.featuredImage : null
  const src = mediaUrl(image?.url)
  const category = isCategory(post.category) ? post.category : null
  const date = formatPostDate(post.publishedAt)

  return (
    <>
      <article className="container-sanna py-12 md:py-16">
        <p className="text-xs tracking-[0.22em] text-primary uppercase">
          <Link href="/blog/" className="hover:underline">
            Blog
          </Link>
          {category ? ` · ${category.title}` : ""}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-tight text-balance md:text-5xl">
          {post.title}
        </h1>
        {date ? (
          <p className="mt-4 text-sm text-muted-foreground">{date}</p>
        ) : null}
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {post.excerpt}
        </p>
        {src ? (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[1.6rem] bg-muted">
            <Image
              src={src}
              alt={image?.alt || post.title}
              fill
              className="object-cover"
              sizes="(max-width: 1120px) 100vw, 1120px"
              priority
            />
          </div>
        ) : null}
        <div className="mx-auto mt-10 max-w-3xl">
          <PostRichText data={post.content} />
        </div>
      </article>
      <CtaBand />
    </>
  )
}
