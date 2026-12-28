import type { Metadata } from "next"

import { site } from "@/modules/site/domain/site"

export const metadata: Metadata = {
  title: "Política de privacitat",
  description:
    "Política de privacitat de Sanna Benestar: com tractem les dades de contacte, reserves, compres, comptes i targetes regal.",
  alternates: { canonical: "/politica-de-privacidad/" },
}

export default function PrivacyPage() {
  return (
    <article className="container-sanna max-w-3xl py-16">
      <h1 className="text-4xl">Política de privacitat</h1>
      <div className="mt-6 space-y-6 leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-2xl text-foreground">Responsable</h2>
          <p className="mt-3">
            El responsable del tractament és {site.legalName}, amb domicili a{" "}
            {site.address.full} i correu {site.email}.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-foreground">Quines dades tractem</h2>
          <p className="mt-3">
            Tractem les dades que ens fas arribar per telèfon, WhatsApp, correu
            o el formulari de contacte. També tractem les dades necessàries per
            comprar o reservar: nom, correu, telèfon i, si demanes enviament,
            l&apos;adreça. Si crees un compte, hi desem les dades d&apos;accés i
            l&apos;historial de comandes, cites i targetes regal.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-foreground">Per a què les fem servir</h2>
          <p className="mt-3">
            Fem servir aquestes dades per respondre consultes, gestionar
            reserves, preparar comandes, enviar targetes regal, tramitar
            pagaments i, si ens ho demanes, enviar l&apos;enllaç per valorar un
            producte o un tractament.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-foreground">Base jurídica i destinataris</h2>
          <p className="mt-3">
            La base jurídica és el teu consentiment i, si escau, l&apos;execució
            d&apos;un servei demanat. No venem dades a tercers. Les consultes
            del formulari s&apos;envien al correu del centre i a un bot de
            Telegram perquè l&apos;equip les pugui atendre. Els pagaments amb
            targeta es processen amb Stripe. WhatsApp, el correu electrònic,
            Telegram i Stripe poden implicar transferències segons les
            condicions d&apos;aquests serveis.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-foreground">Drets i conservació</h2>
          <p className="mt-3">
            Pots exercir els drets d&apos;accés, rectificació, supressió,
            oposició, limitació i portabilitat escrivint a {site.email}. També
            pots presentar una reclamació davant l&apos;autoritat de control
            competent.
          </p>
          <p className="mt-3">
            Conservem les dades el temps necessari per atendre la teva
            sol·licitud, gestionar la compra o la reserva i complir les
            obligacions legals aplicables.
          </p>
        </section>
      </div>
    </article>
  )
}
