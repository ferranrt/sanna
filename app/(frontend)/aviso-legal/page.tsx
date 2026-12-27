import type { Metadata } from "next"

import { site } from "@/modules/site/domain/site"

export const metadata: Metadata = {
  title: "Avís legal",
  description: "Avís legal del lloc web de Sanna Benestar a Palamós.",
  alternates: { canonical: "/aviso-legal/" },
  robots: { index: true, follow: true },
}

export default function LegalPage() {
  return (
    <article className="container-sanna max-w-3xl py-16">
      <h1 className="text-4xl">Avís legal</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
        <p>
          Aquest lloc web és titularitat de {site.legalName}, amb domicili a{" "}
          {site.address.full}. Contacte: {site.email} · {site.phoneDisplay}.
        </p>
        <p>
          El NIF/CIF i el nom de la persona responsable es completaran quan el
          centre faciliti les dades fiscals definitives.
        </p>
        <p>
          Els continguts d&apos;aquest web tenen caràcter informatiu. Els preus
          i serveis poden actualitzar-se. Per a una reserva confirmada, contacta
          directament amb el centre.
        </p>
        <p>
          Queda prohibida la reproducció dels textos i materials sense
          autorització, excepte per a ús privat.
        </p>
      </div>
    </article>
  )
}
