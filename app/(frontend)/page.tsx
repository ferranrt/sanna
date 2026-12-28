import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "@/shared/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"
import { faqs } from "@/modules/site/domain/content"
import { FaqAccordion } from "@/modules/site/ui/faq-accordion"
import { getPublishedPosts } from "@/modules/blog/application/get-published-posts"
import { site } from "@/modules/site/domain/site"
import { siteImages } from "@/modules/site/domain/images"
import { cn } from "@/shared/lib/utils"
import { PostCard } from "@/modules/blog/ui/post-card"
import { CtaBand } from "@/modules/site/ui/cta-band"
import { faqJsonLd, JsonLd } from "@/modules/site/ui/json-ld"
import { GoogleReviews } from "@/modules/site/ui/google-reviews"
import { LandingPicture } from "@/modules/site/ui/landing-picture"

export const metadata: Metadata = {
  title: "Sanna Benestar | Centre de bellesa orgànica a Palamós",
  description:
    "Sanna Benestar, centre de massatges, facials, rituals i cosmètica orgànica a Palamós. Reserva un tractament, compra productes o regala una targeta.",
  alternates: { canonical: "/" },
}

const pillars = [
  {
    href: "/tractaments/benestar/",
    title: "Benestar corporal i facial",
    text: "Massatges corporals i facials a Palamós per alliberar tensions, drenar i cuidar la pell.",
    src: siteImages.home.wellness,
    label: "Sessió de massatge o facial al centre",
    cta: "Veure massatges i facials",
  },
  {
    href: "/tractaments/cosmetica/",
    title: "Cosmètica orgànica",
    text: "Cosmètica natural Sanna, lliure de tòxics, per continuar la cura de la pell a casa.",
    src: siteImages.home.cosmetics,
    label: "Productes de cosmètica natural Sanna",
    cta: "Veure la cosmètica Sanna",
  },
  {
    href: "/tractaments/rituals-i-events/",
    title: "Rituals i experiències",
    text: "Rituals holístics, cabina doble DuoRelax i tallers facials, sols o en companyia.",
    src: siteImages.home.rituals,
    label: "Ritual holístic o experiència compartida",
    cta: "Veure rituals i experiències",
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
          src={siteImages.home.hero}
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
              Massatges, facials, rituals i cosmètica natural al Carrer Josep
              Fàbrega i Pou, 32. Pots reservar un tractament en línia, comprar
              productes per a casa o demanar assessorament.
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
                href="/botiga/"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white"
                )}
              >
                Reservar un tractament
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
          <h2 className="mt-3 text-4xl">
            Massatges, pell i calma en un mateix centre
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            A Sanna Benestar treballem el cos i la pell amb una mirada
            personalitzada. Si arribes amb tensions, cansament o una pell que
            demana cura, t&apos;ajudem a triar un massatge, un facial o una
            rutina de cosmètica natural.
          </p>
          <p className="mt-4 text-foreground/80 italic">
            Quan et prioritzes, és quan et sents millor amb tu mateix.
          </p>
        </div>
        <LandingPicture
          src={siteImages.home.space}
          alt="Interior càlid del centre de Palamós"
        />
      </section>

      <section className="bg-card/70 py-16">
        <div className="container-sanna">
          <h2 className="max-w-2xl text-4xl">
            Tractaments, cosmètica i rituals a Sanna
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <Card key={pillar.href} className="h-full gap-0 py-0">
                <LandingPicture
                  src={pillar.src}
                  aspect="video"
                  alt={pillar.label}
                  className="[&>img:object-top] rounded-none border-0"
                />
                <CardHeader className="pt-5">
                  <CardTitle>
                    <h3 className="text-2xl">{pillar.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {pillar.text}
                  </CardDescription>
                </CardContent>
                <CardFooter className="pb-5">
                  <Link
                    href={pillar.href}
                    className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {pillar.cta}
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container-sanna py-16">
        <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <LandingPicture
            src={siteImages.home.oleoserum}
            alt="Oleosèrum i productes de cosmètica natural Sanna"
            aspect="square"
          />

          <div>
            <h2 className="text-4xl">
              Cosmètica natural per continuar la cura a casa
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              La línia Sanna és cosmètica orgànica per a la cura diària de la
              pell: neteja, olis, cremes i productes corporals. L&apos;objectiu
              és entendre què necessita la pell i proposar una rutina clara.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Treballem amb productes naturals, lliures de tòxics. Cada
              tractament, ritual o rutina es pensa per a la persona que tenim
              davant, al centre de Palamós o amb enviament a casa.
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

      <GoogleReviews />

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
        <h2 className="text-4xl">Preguntes freqüents sobre Sanna</h2>
        <FaqAccordion />
      </section>

      <section className="container-sanna mt-16">
        <Card>
          <CardHeader>
            <CardTitle>
              <h2 className="text-3xl">Política de cancel·lació</h2>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="leading-relaxed text-muted-foreground">
              Si no pots venir a la cita, avisa amb un mínim de 24 hores. Així
              podem oferir aquell espai a una altra persona.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Si la reserva s&apos;ha pagat amb una targeta regal, pots cancel·lar
              fins a 24 hores abans. Amb menys antelació, o si no et presentes, el
              servei queda marcat com a realitzat.
            </p>
            <p className="text-sm">
              {site.address.full} · {site.phoneDisplay}
            </p>
          </CardContent>
        </Card>
      </section>

      <CtaBand />
    </>
  )
}
