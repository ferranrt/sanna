import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { CtaBand } from "@/components/site/cta-band"
import { ImagePlaceholder } from "@/components/site/image-placeholder"
import { JsonLd, faqJsonLd } from "@/components/site/json-ld"
import { PostCard } from "@/components/site/post-card"
import { buttonVariants } from "@/components/ui/button"
import { faqs } from "@/lib/content"
import { getPublishedPosts } from "@/lib/payload"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Sanna Benestar | Centre de bellesa orgànica a Palamós",
  description:
    "Centre de bellesa i benestar a Palamós. Massatges, rituals holístics i cosmètica natural per recuperar l'equilibri del cos i la lluminositat de la pell.",
  alternates: { canonical: "/" },
}

const pillars = [
  {
    href: "/tractaments/benestar/",
    title: "Benestar corporal i facial",
    text: "Massatges i facials personalitzats per alliberar tensions, drenar i retornar la calma.",
    slot: "benestar.jpg",
    label: "Sessió de massatge o facial al centre",
  },
  {
    href: "/tractaments/cosmetica/",
    title: "Cosmètica orgànica",
    text: "Fórmules naturals, lliures de tòxics, per cuidar la pell de l'interior cap a l'exterior.",
    slot: "bellesa.jpg",
    label: "Productes de cosmètica natural Sanna",
  },
  {
    href: "/tractaments/rituals-i-events/",
    title: "Rituals i experiències",
    text: "Tractaments sensorials, cabines dobles i tallers per gaudir sols o en companyia.",
    slot: "rituals.jpg",
    label: "Ritual holístic o experiència compartida",
  },
]

export const revalidate = 60

export default async function HomePage() {
  const posts = await getPublishedPosts(3)

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <section className="relative min-h-[70vh] overflow-hidden md:min-h-[78vh]">
        <Image
          src="/images/hero-inici.jpg"
          alt="Entrada de Sanna Benestar a Palamós, amb parets de pedra, orquídies i cosmètica natural"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#3a2f2b]/70 via-[#3a2f2b]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="container-sanna py-12 text-white md:py-16">
            <p className="text-xs tracking-[0.24em] uppercase">
              Palamós · Costa Brava
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl leading-tight text-balance md:text-6xl">
              Centre de bellesa orgànica i benestar a Palamós
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">
              Un oasi de calma on la bellesa i el benestar treballen junts.
              Cosmètica natural, massatges i rituals per recuperar
              l&apos;harmonia del cos i l&apos;equilibri de la ment.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tractaments/"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-white text-primary hover:bg-white/90"
                )}
              >
                Veure tractaments
              </Link>
              <Link
                href="/contacta/"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white"
                )}
              >
                Reservar cita
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-sanna grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <p className="text-xs tracking-[0.22em] text-primary uppercase">
            Sanna Benestar
          </p>
          <h2 className="mt-3 text-4xl">Recupera l&apos;equilibri natural</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            El ritme de vida, l&apos;alimentació, la manca de descans o alguns
            problemes de salut poden desequilibrar el cos, tant a nivell físic
            com emocional. A Sanna t&apos;acompanyem a recuperar la lluminositat
            de la pell i la calma interior, amb una visió holística,
            personalitzada i sostenible.
          </p>
          <p className="mt-4 text-foreground/80 italic">
            Quan et prioritzes, és quan et sents millor amb tu mateix.
          </p>
        </div>
        <ImagePlaceholder
          label="Interior càlid del centre de Palamós"
          slot="espai.jpg"
          aspect="video"
        />
      </section>

      <section className="bg-card/70 py-16">
        <div className="container-sanna">
          <h2 className="max-w-2xl text-4xl">
            Tres maneres de cuidar-te a Sanna
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.href}
                className="overflow-hidden rounded-[1.6rem] border border-border bg-background"
              >
                <ImagePlaceholder
                  label={pillar.label}
                  slot={pillar.slot}
                  aspect="video"
                  className="rounded-none border-0"
                />
                <div className="p-5">
                  <h3 className="text-2xl">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pillar.text}
                  </p>
                  <Link
                    href={pillar.href}
                    className="mt-4 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Descobrir
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-sanna py-16">
        <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <ImagePlaceholder
            label="Detall de textures, olis o plantes de la línia Sanna"
            slot="productes-oleoserum.jpg"
            aspect="square"
          />
          <div>
            <h2 className="text-4xl">Bellesa, equilibri i benestar</h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              El propòsit de Sanna és acompanyar-te amb joies vegetals i una
              mirada integral de les necessitats del cos. La pell reflecteix
              l&apos;estat anímic: deshidratació, flacciditat o cansament. El
              secret és entendre l&apos;origen per embellir de dins cap enfora.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Treballem amb productes naturals, lliures de tòxics, i promovem
              una bellesa orgànica i artesanal. El compromís és cuidar-te a tu i
              també el medi ambient.
            </p>
            <Link
              href="/sobre-nosaltres/"
              className={cn(buttonVariants({ size: "lg" }), "mt-6")}
            >
              Coneix Sanna
            </Link>
          </div>
        </div>
      </section>

      {posts.length > 0 ? (
        <section className="container-sanna pb-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl">Del blog de Sanna</h2>
            <Link
              href="/blog/"
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Veure tots els articles
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="container-sanna">
        <h2 className="text-4xl">Preguntes freqüents</h2>
        <div className="mt-6 grid gap-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-2xl border border-border bg-card px-5 py-4"
            >
              <summary className="cursor-pointer font-medium">
                {faq.question}
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="container-sanna mt-16 rounded-[1.6rem] border border-border bg-card p-6 md:p-8">
        <h2 className="text-3xl">Política de cancel·lació</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Et demanem responsabilitat amb les cites. Si no et presentes o
          cancel·les sense avisar amb un mínim de 24 hores, no podrem oferir
          aquell espai a una altra persona. Valora el temps de les terapeutes i
          de qui no ha pogut reservar.
        </p>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Si tens una reserva amb xec regal, pots cancel·lar fins a 24 hores
          abans. Amb menys antelació, o si no et presentes, el servei queda
          marcat com a realitzat.
        </p>
        <p className="mt-4 text-sm">
          {site.address.full} · {site.phoneDisplay}
        </p>
      </section>

      <CtaBand />
    </>
  )
}
