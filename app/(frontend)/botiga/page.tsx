import type { Metadata } from "next"
import Link from "next/link"

import { listCategories, listProducts } from "@/modules/catalog/infrastructure/catalog-repo"
import type { CatalogProduct } from "@/modules/catalog/domain/product"
import { ProductCard } from "@/modules/commerce/ui/product-card"
import { PageHero } from "@/modules/site/ui/page-hero"
import { siteImages } from "@/modules/site/domain/images"
import { Button } from "@/shared/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/shared/ui/empty"

export const metadata: Metadata = {
  title: "Botiga de cosmètica, tractaments i targetes regal",
  description:
    "Botiga de Sanna Benestar a Palamós: compra cosmètica orgànica, reserva un massatge o un facial, o regala una targeta. Recollida al centre o enviament.",
  alternates: { canonical: "/botiga/" },
}

const typeFilters = [
  { href: "/botiga/", label: "Tot", tipus: undefined },
  { href: "/botiga/?tipus=bookable", label: "Tractaments", tipus: "bookable" },
  { href: "/botiga/?tipus=physical", label: "Cosmètica", tipus: "physical" },
  { href: "/botiga/?tipus=gift_card", label: "Regals", tipus: "gift_card" },
] as const

const treatmentSections = [
  { slug: "benestar-corporal", title: "Benestar corporal" },
  { slug: "benestar-facial", title: "Benestar facial" },
  { slug: "rituals", title: "Rituals" },
] as const

function ProductGrid({ products }: { products: CatalogProduct[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 lg:gap-x-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

function TreatmentSections({ products }: { products: CatalogProduct[] }) {
  const groupedIds = new Set<number>()
  const sections = treatmentSections
    .map((section) => {
      const items = products.filter((product) =>
        product.categories.some((category) => category.slug === section.slug)
      )
      for (const item of items) groupedIds.add(item.id)
      return { ...section, items }
    })
    .filter((section) => section.items.length > 0)
  const rest = products.filter((product) => !groupedIds.has(product.id))

  return (
    <div className="flex flex-col gap-12">
      {sections.map((section) => (
        <section key={section.slug}>
          <h2 className="mb-6 text-3xl">{section.title}</h2>
          <ProductGrid products={section.items} />
        </section>
      ))}
      {rest.length > 0 ? (
        <section>
          <h2 className="mb-6 text-3xl">Altres tractaments</h2>
          <ProductGrid products={rest} />
        </section>
      ) : null}
    </div>
  )
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; tipus?: string }>
}) {
  const params = await searchParams
  const tipus =
    params.tipus === "physical" ||
    params.tipus === "bookable" ||
    params.tipus === "gift_card"
      ? params.tipus
      : undefined
  const [products, categories] = await Promise.all([
    listProducts({
      category: params.categoria,
      type: tipus,
    }),
    params.categoria ? listCategories() : Promise.resolve([]),
  ])
  const activeCategory = categories.find((category) => category.slug === params.categoria)

  return (
    <>
      <PageHero
        eyebrow="Botiga Sanna"
        title="Compra cosmètica, reserva un tractament o regala una targeta"
        description="Tria un tractament, un producte o una targeta regal."
        imageLabel="Cosmètica Sanna"
        imageSrc={siteImages.cosmetics.hero}
      />
      <div className="container-sanna pb-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {typeFilters.map((filter) => {
            const active = !params.categoria && (filter.tipus ?? "") === (tipus ?? "")
            return (
              <Button
                key={filter.href}
                render={<Link href={filter.href} />}
                nativeButton={false}
                variant={active ? "default" : "outline"}
              >
                {filter.label}
              </Button>
            )
          })}
        </div>
        {activeCategory ? (
          <p className="mb-6 text-sm text-muted-foreground">
            Categoria: {activeCategory.name}.{" "}
            <Link href="/botiga/" className="text-primary underline underline-offset-4">
              Veure-ho tot
            </Link>
          </p>
        ) : null}
        {products.length === 0 ? (
          <Empty className="border border-dashed">
            <EmptyHeader>
              <EmptyTitle>No hi ha productes en aquesta selecció</EmptyTitle>
              <EmptyDescription>
                Prova un altre filtre o torna a veure tot el catàleg.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          tipus === "bookable" ? (
            <TreatmentSections products={products} />
          ) : (
            <ProductGrid products={products} />
          )
        )}
      </div>
    </>
  )
}
