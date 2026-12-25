import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de galetes",
  description:
    "Informació sobre les galetes del web de Sanna Benestar. Aquest lloc no utilitza galetes de publicitat ni d'analítica.",
  alternates: { canonical: "/politica-de-cookies/" },
}

export default function CookiesPage() {
  return (
    <article className="container-sanna max-w-3xl py-16">
      <h1 className="text-4xl">Política de galetes</h1>
      <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
        <p>
          Aquest lloc web no utilitza galetes de publicitat ni d&apos;analítica.
          Només es poden fer servir galetes tècniques imprescindibles per al
          funcionament del lloc, si el servidor o el navegador les necessiten.
        </p>
        <p>
          El mapa de contacte es mostra amb OpenStreetMap. Si en el futur
          s&apos;afegeixen serveis de tercers, actualitzarem aquesta pàgina i,
          si cal, demanarem el teu consentiment.
        </p>
      </div>
    </article>
  )
}
