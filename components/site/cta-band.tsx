import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { site, whatsappLink } from "@/lib/site"
import { cn } from "@/lib/utils"

export function CtaBand({
  title = "Reserva el teu moment a Sanna",
  text = "Explica'ns què necessites i t'ajudem a triar el tractament o la rutina que millor s'adapta a tu.",
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="container-sanna mt-16">
      <div className="rounded-[2rem] bg-primary px-6 py-10 text-primary-foreground md:px-12">
        <h2 className="max-w-2xl text-3xl md:text-4xl">{title}</h2>
        <p className="mt-4 max-w-2xl text-primary-foreground/80">{text}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappLink(
              "Hola Sanna, voldria reservar una sessió al centre de Palamós."
            )}
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "bg-secondary text-secondary-foreground"
            )}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp {site.phoneDisplay}
          </a>
          <Link
            href="/contacta/"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
            )}
          >
            Anar a contacte
          </Link>
        </div>
      </div>
    </section>
  )
}
