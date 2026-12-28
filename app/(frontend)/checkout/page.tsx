import type { Metadata } from "next"

import { CheckoutForm } from "@/modules/commerce/ui/checkout-form"

export const metadata: Metadata = {
  title: "Finalitzar la compra",
  description:
    "Completa la compra o la reserva a Sanna Benestar. Pots pagar com a convidat amb el correu i el telèfon.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout/" },
}

export default function CheckoutPage() {
  return (
    <div className="container-sanna py-12">
      <h1 className="text-4xl">Finalitzar la compra</h1>
      <p className="mt-3 mb-8 max-w-2xl text-muted-foreground">
        Pots comprar com a convidat. Revisa la comanda i completa les dades per pagar.
      </p>
      <CheckoutForm />
    </div>
  )
}
