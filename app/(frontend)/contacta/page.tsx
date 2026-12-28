import type { Metadata } from "next"

import { ContactForm } from "@/modules/contact/ui/contact-form"
import { siteImages } from "@/modules/site/domain/images"
import { PageHero } from "@/modules/site/ui/page-hero"
import { site } from "@/modules/site/domain/site"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"

export const metadata: Metadata = {
  title: "Contacte i reserves a Sanna Benestar, Palamós",
  description:
    "Contacta amb Sanna Benestar a Palamós: Carrer Josep Fàbrega i Pou, 32. Telèfon i WhatsApp 607 57 54 25. Correu info@sannabenestar.com. També pots reservar en línia.",
  alternates: { canonical: "/contacta/" },
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacte"
        title="Contacte i reserves a Sanna, Palamós"
        description="Envia el formulari, escriu per WhatsApp o truca al 607 57 54 25. Si ja saps quin tractament vols, també el pots reservar en línia des de la botiga."
        imageLabel="Façana o entrada del centre a Palamós"
        imageSrc={siteImages.contact.hero}
      />
      <section className="container-sanna grid gap-8 pb-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>
                <h2 className="text-3xl">Dades de contacte de Sanna Benestar</h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-col gap-3 text-muted-foreground">
                <li>
                  Telèfon i WhatsApp:{" "}
                  <a className="text-foreground" href={`tel:${site.phoneTel}`}>
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  Correu:{" "}
                  <a className="text-foreground" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </li>
                <li>
                  Adreça:{" "}
                  <a
                    className="text-foreground"
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {site.address.full}
                  </a>
                </li>
                <li>
                  Instagram:{" "}
                  <a
                    className="text-foreground"
                    href={site.instagram}
                    target="_blank"
                    rel="noreferrer"
                  >
                    @sannabenestar
                  </a>
                </li>
              </ul>
              <CardDescription>
                L&apos;horari d&apos;obertura encara no està publicat en aquesta
                pàgina. Per saber si hi ha hora, reserva en línia o consulta
                disponibilitat per telèfon o WhatsApp.
              </CardDescription>
            </CardContent>
          </Card>
          <iframe
            title="Mapa de Sanna Benestar a Palamós"
            src={site.mapsEmbed}
            className="h-72 w-full rounded-xl border border-border"
            loading="lazy"
          />
        </div>
        <ContactForm />
      </section>
    </>
  )
}
