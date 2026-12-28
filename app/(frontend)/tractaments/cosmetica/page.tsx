import type { Metadata } from "next"

import Link from "next/link"

import { PageHero } from "@/modules/site/ui/page-hero"
import { CtaBand } from "@/modules/site/ui/cta-band"
import { productGroups } from "@/modules/site/domain/content"
import { listProducts } from "@/modules/catalog/infrastructure/catalog-repo"
import { siteImages } from "@/modules/site/domain/images"
import { LandingPicture } from "@/modules/site/ui/landing-picture"
import { Button } from "@/shared/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"
import { formatCents, effectivePriceCents } from "@/shared/domain/money"

export const metadata: Metadata = {
  title: "Cosmètica orgànica i natural Sanna a Palamós",
  description:
    "Cosmètica natural Sanna a Palamós: neteja, oleosèrum, pell sensible, emulsions facials, protecció solar i cures corporals. Recollida al centre o enviament.",
  alternates: { canonical: "/tractaments/cosmetica/" },
}

export default async function CosmeticsPage() {
  const products = await listProducts({ type: "physical" })

  return (
    <>
      <PageHero
        eyebrow="Cosmètica Sanna"
        title="Cosmètica orgànica per a la cura diària de la pell"
        description="La línia Sanna és cosmètica natural per netejar, nodrir i protegir la pell. Pots conèixer-la al centre de Palamós, comprar-la a la botiga i recollir-la o demanar enviament."
        imageLabel="Línia completa de cosmètica Sanna"
        imageSrc={siteImages.cosmetics.hero}
      />
      <div className="container-sanna space-y-16 pb-8">
        {productGroups.map((group, index) => (
          <section
            key={group.id}
            className="grid items-start gap-8 md:grid-cols-2"
          >
            <LandingPicture
              src={
                siteImages.cosmetics.groups[
                  group.id as keyof typeof siteImages.cosmetics.groups
                ] ?? siteImages.cosmetics.fallback
              }
              alt={group.imageLabel}
              aspect="portrait"
              className={index % 2 === 1 ? "md:order-2" : undefined}
            />

            <div>
              <h2 className="text-4xl">{group.title}</h2>
              <p className="mt-3 text-muted-foreground">{group.intro}</p>
              <div className="mt-6 space-y-6">
                {products
                  .filter((product) =>
                    product.categories.some((category) => category.slug === group.id)
                  )
                  .map((product) => (
                    <Card key={product.id}>
                      <CardHeader>
                        <CardTitle className="text-2xl">{product.name}</CardTitle>
                        <CardDescription>
                          {formatCents(
                            effectivePriceCents(
                              product.priceCents,
                              product.salePriceCents
                            )
                          )}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="leading-relaxed text-foreground/80">
                          {product.description}
                        </p>
                      </CardContent>
                      <CardFooter>
                        <Button
                          render={<Link href={`/botiga/${product.slug}/`} />}
                          nativeButton={false}
                          size="sm"
                        >
                          Comprar
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
              </div>
            </div>
          </section>
        ))}

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">
              Recollida al centre o enviament a casa
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="max-w-3xl leading-relaxed text-muted-foreground">
              Els productes Sanna es poden recollir al centre de Palamós o
              demanar amb enviament. Si no saps quina rutina triar, t&apos;ajudem
              a partir del tipus de pell i del que vols cuidar.
            </p>
          </CardContent>
        </Card>
      </div>
      <CtaBand
        title="Vols assessorament sobre la teva rutina?"
        text="Explica'ns com és la teva pell i t'orientem amb la cosmètica Sanna, al centre o amb enviament."
      />
    </>
  )
}
