import type { Metadata } from "next"

import { site } from "@/modules/site/domain/site"

export const metadata: Metadata = {
  title: "Política de privacitat",
  description:
    "Política de privacitat de Sanna Benestar: com tractem les dades de contacte i reserves.",
  alternates: { canonical: "/politica-de-privacidad/" },
}

export default function PrivacyPage() {
  return (
    <article className="container-sanna max-w-3xl py-16">
      <h1 className="text-4xl">Política de privacitat</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
        <p>
          El responsable del tractament és {site.legalName}, amb domicili a{" "}
          {site.address.full} i correu {site.email}.
        </p>
        <p>
          Les dades que ens facis arribar per telèfon, WhatsApp, correu o el
          formulari de contacte s&apos;utilitzen només per gestionar reserves,
          consultes i l&apos;assessorament sol·licitat.
        </p>
        <p>
          La base jurídica és el teu consentiment i, si escau, l&apos;execució
          d&apos;un servei demanat. No venem dades a tercers. Les consultes del
          formulari s&apos;envien al correu del centre i a un bot de Telegram
          perquè l&apos;equip les pugui atendre. WhatsApp, el correu electrònic
          i Telegram poden implicar transferències segons les condicions
          d&apos;aquests serveis.
        </p>
        <p>
          Pots exercir els drets d&apos;accés, rectificació, supressió,
          oposició, limitació i portabilitat escrivint a {site.email}. També
          pots presentar una reclamació davant l&apos;autoritat de control
          competent.
        </p>
        <p>
          Conservem les dades el temps necessari per atendre la teva sol·licitud
          i les obligacions legals aplicables.
        </p>
      </div>
    </article>
  )
}
