import type { Metadata } from "next"

import { CartPanel } from "@/modules/commerce/ui/cart-panel"

export const metadata: Metadata = {
  title: "Cistella",
  description: "Revisa els productes, tractaments o targetes regal de la teva cistella a Sanna Benestar.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/cistella/" },
}

export default function CartPage() {
  return (
    <div className="container-sanna py-12">
      <h1 className="text-4xl">La teva cistella</h1>
      <p className="mt-3 mb-8 max-w-2xl text-muted-foreground">
        Revisa el que has triat abans de continuar.
      </p>
      <CartPanel />
    </div>
  )
}
