import type { Metadata } from "next"

import { listProducts } from "@/modules/catalog/infrastructure/catalog-repo"
import { ProductCard } from "@/modules/commerce/ui/product-card"
import { PageHero } from "@/modules/site/ui/page-hero"
import { siteImages } from "@/modules/site/domain/images"

export const metadata: Metadata = {
  title: "Targetes regal de massatges i cosmètica",
  description:
    "Targetes regal de Sanna Benestar a Palamós. Tria un import, rep el codi per correu i fes-lo servir en un tractament o una compra de cosmètica.",
  alternates: { canonical: "/regal/" },
}

export default async function GiftPage() {
  const products = await listProducts({ type: "gift_card" })
  return (
    <>
      <PageHero
        eyebrow="Targetes regal"
        title="Targetes regal de Sanna per a tractaments i cosmètica"
        description="Tria un import. El codi arriba per correu després del pagament."
        imageLabel="Detall de cosmètica Sanna"
        imageSrc={siteImages.home.oleoserum}
      />
      <div className="container-sanna grid grid-cols-2 gap-x-4 gap-y-8 pb-8 lg:grid-cols-4 lg:gap-x-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
}
