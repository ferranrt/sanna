import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de galetes",
  description:
    "Informació sobre les galetes del web de Sanna Benestar. El lloc usa galetes tècniques per a la cistella i la sessió, i no usa galetes de publicitat ni d'analítica.",
  alternates: { canonical: "/politica-de-cookies/" },
}

export default function CookiesPage() {
  return (
    <article className="container-sanna max-w-3xl py-16">
      <h1 className="text-4xl">Política de galetes</h1>
      <div className="mt-6 space-y-6 leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-2xl text-foreground">Quines galetes fem servir</h2>
          <p className="mt-3">
            Aquest lloc web no utilitza galetes de publicitat ni d&apos;analítica.
            Sí que usa galetes tècniques imprescindibles per al funcionament de
            la botiga i del compte.
          </p>
        </section>
        <section>
          <h2 className="text-2xl text-foreground">Galetes tècniques</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-foreground">sanna_cart</strong>: manté la
              cistella de compra o reserva. Dura 30 dies.
            </li>
            <li>
              <strong className="text-foreground">sanna_customer</strong>: manté
              la sessió si entres al compte de client. Dura 7 dies.
            </li>
            <li>
              <strong className="text-foreground">sanna_staff</strong>: manté la
              sessió del personal al panell de gestió. Dura 7 dies.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="text-2xl text-foreground">Mapa i serveis de tercers</h2>
          <p className="mt-3">
            El mapa de contacte es mostra amb OpenStreetMap. El pagament amb
            targeta es fa a través de Stripe. Si en el futur s&apos;afegeixen
            serveis de tercers que usin galetes no tècniques, actualitzarem
            aquesta pàgina i, si cal, demanarem el teu consentiment.
          </p>
        </section>
      </div>
    </article>
  )
}
