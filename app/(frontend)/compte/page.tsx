import type { Metadata } from "next"

import { AccountPanel } from "@/modules/accounts/ui/account-panel"

export const metadata: Metadata = {
  title: "El meu compte",
  description:
    "Consulta comandes, cites, targetes regal i valoracions a Sanna Benestar. El compte és opcional: també pots comprar i reservar com a convidat.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/compte/" },
}

export default function AccountPage() {
  return (
    <div className="container-sanna py-12">
      <h1 className="text-4xl">El meu compte</h1>
      <p className="mt-3 mb-8 max-w-2xl text-muted-foreground">
        El compte és opcional. Serveix per consultar comandes, cites, targetes
        regal i valoracions. Pots comprar i reservar com a convidat, amb el
        correu i el telèfon.
      </p>
      <AccountPanel />
    </div>
  )
}
