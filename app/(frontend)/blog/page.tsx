import type { Metadata } from "next"

import { CtaBand } from "@/modules/site/ui/cta-band"
import { PostCard } from "@/modules/blog/ui/post-card"
import { getPublishedPosts } from "@/modules/blog/application/get-published-posts"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/shared/ui/empty"

export const metadata: Metadata = {
  title: "Blog de benestar, rituals i cosmètica natural",
  description:
    "Blog de Sanna Benestar a Palamós: articles sobre massatges, rituals, cosmètica natural i cura quotidiana de la pell.",
  alternates: { canonical: "/blog/" },
}

export const revalidate = 60

export default async function BlogPage() {
  const posts = await getPublishedPosts()

  return (
    <>
      <section className="container-sanna py-12 md:py-16">
        <p className="text-xs tracking-[0.22em] text-primary uppercase">
          Blog de Sanna
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-tight text-balance md:text-5xl">
          Blog de benestar, rituals i cosmètica natural
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Articles de Sanna Benestar sobre massatges, rituals, cosmètica
          orgànica i cures quotidianes. El centre és a Palamós.
        </p>
      </section>

      <section className="container-sanna pb-8">
        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <Empty className="border border-dashed">
            <EmptyHeader>
              <EmptyTitle>Encara no hi ha articles publicats</EmptyTitle>
              <EmptyDescription>
                Quan publiquem un article sobre massatges, rituals o cosmètica
                natural, apareixerà en aquesta pàgina.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </section>

      <CtaBand />
    </>
  )
}
