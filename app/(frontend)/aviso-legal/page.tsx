import type { Metadata } from "next"

import { site } from "@/modules/site/domain/site"

export const metadata: Metadata = {
  title: "Avís legal",
  description:
    "Avís legal del web de Sanna Benestar a Palamós: titular, contacte i condicions d'ús.",
  alternates: { canonical: "/aviso-legal/" },
  robots: { index: true, follow: true },
}

export default function LegalPage() {
  return (
    <article className="container-sanna max-w-3xl py-16">
      <h1 className="text-4xl">Avís legal</h1>
      <div className="mt-6 space-y-6 leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-2xl text-foreground">Titular del web</h2>
          <p className="mt-3">
            Aquest lloc web és titularitat de {site.legalName}, amb domicili a{" "}
            {site.address.full}. Contacte: {site.email} · {site.phoneDisplay}.
          </p>
          <p className="mt-3">
            El NIF/CIF i el nom de la persona responsable es completaran quan el
            centre faciliti les dades fiscals definitives.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-foreground">Continguts i preus</h2>
          <p className="mt-3">
            Els continguts d&apos;aquest web expliquen els serveis del centre:
            massatges, facials, rituals, cosmètica i targetes regal. Els preus i
            la disponibilitat es mostren a la botiga i a les fitxes de reserva,
            i poden actualitzar-se.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-foreground">Reserves i compres</h2>
          <p className="mt-3">
            Pots reservar un tractament o comprar productes des de la botiga,
            com a convidat o amb un compte. Una reserva queda confirmada quan
            completes el procés de reserva o de pagament. Si necessites ajuda,
            contacta amb el centre.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-foreground">Propietat dels continguts</h2>
          <p className="mt-3">
            Queda prohibida la reproducció dels textos i materials sense
            autorització, excepte per a ús privat.
          </p>
        </section>
      </div>
    </article>
  )
}
