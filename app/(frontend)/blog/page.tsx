import type { Metadata } from "next"

import { CtaBand } from "@/modules/site/ui/cta-band"
import { PostCard } from "@/modules/blog/ui/post-card"
import { getPublishedPosts } from "@/modules/blog/application/get-published-posts"

export const metadata: Metadata = {
  title: "Blog de benestar i bellesa orgànica",
  description:
    "Articles de Sanna Benestar sobre massatges, rituals, cosmètica natural i cura quotidiana a Palamós.",
  alternates: { canonical: "/blog/" },
}

export const revalidate = 60

export default async function BlogPage() {
  const posts = await getPublishedPosts()

  return (
    <>
      <section className="container-sanna py-12 md:py-16">
        <p className="text-xs tracking-[0.22em] text-primary uppercase">
          Diari de Sanna
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-tight text-balance md:text-5xl">
          Consells de benestar, rituals i cosmètica natural
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Un espai per compartir cures, idees i petites pauses al voltant del
          benestar i la bellesa orgànica.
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
          <div className="rounded-[1.6rem] border border-dashed border-border bg-card px-6 py-12 text-center">
            <h2 className="text-3xl">Encara no hi ha articles publicats</h2>
            <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
              Aviat compartirem consells de cura, rituals i cosmètica natural.
            </p>
          </div>
        )}
      </section>

      <CtaBand />
    </>
  )
}
