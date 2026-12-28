import Link from "next/link"

import { buttonVariants } from "@/shared/ui/button"
import { whatsappLink } from "@/modules/site/domain/site"
import { cn } from "@/shared/lib/utils"
import { Bubbles } from "lucide-react"

export function CtaBand({
  title = "Reserva un tractament o demana assessorament",
  text = "Pots reservar en línia a la botiga, o escriure'ns per triar el massatge, el facial o la rutina que millor s'adapta a tu.",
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
            className={cn(buttonVariants({ variant: "wa", size: "lg" }))}
            target="_blank"
            rel="noreferrer"
          >
            <Bubbles />
            Envia&apos;ns un WhatsApp
          </a>
          <Link
            href="/botiga/"
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
          >
            Reservar en línia
          </Link>
          <Link
            href="/contacta/"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            )}
          >
            Anar a contacte
          </Link>
        </div>
      </div>
    </section>
  )
}
