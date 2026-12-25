import type { Metadata } from "next"

import { CtaBand } from "@/components/site/cta-band"
import { ImagePlaceholder } from "@/components/site/image-placeholder"
import { PageHero } from "@/components/site/page-hero"

export const metadata: Metadata = {
  title: "Sobre Sanna, bellesa orgànica a Palamós",
  description:
    "Coneix Sanna Benestar: un centre de Palamós dedicat a la bellesa orgànica, el benestar holístic i la cosmètica natural, artesanal i respectuosa.",
  alternates: { canonical: "/sobre-nosaltres/" },
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="La nostra mirada"
        title="Un oasi de calma a Palamós"
        description="Sanna neix de la fusió entre bellesa i benestar. Confiem en la combinació de naturalesa i ciència, amb cosmètics de fórmules úniques, avançades i respectuoses."
        imageLabel="Equip o espai de rebuda de Sanna"
        imageSlot="equip.jpg"
      />
      <section className="container-sanna grid gap-8 pb-8 md:grid-cols-2">
        <div className="space-y-4 leading-relaxed text-muted-foreground">
          <h2 className="text-4xl text-foreground">
            Cuidar de tu, i del planeta
          </h2>
          <p>
            El nostre estat anímic es reflecteix a la pell. Per això no ens
            quedem només en el gest estètic: busquem l&apos;origen del
            desequilibri i acompanyem el cos amb una mirada holística.
          </p>
          <p>
            Treballem amb productes naturals, lliures de tòxics, i promovem una
            bellesa orgànica i artesanal. Cada tractament, ritual o rutina es
            pensa per a la persona que tenim davant.
          </p>
          <p>
            El centre és al Carrer Josep Fàbrega i Pou, 32, a Palamós. Un espai
            per aturar-te, respirar i tornar a casa amb més llum a la pell i més
            calma al cos.
          </p>
        </div>
        <ImagePlaceholder
          label="Detall de l'espai, plantes o cabina"
          slot="espai.jpg"
          aspect="portrait"
        />
      </section>
      <CtaBand />
    </>
  )
}
