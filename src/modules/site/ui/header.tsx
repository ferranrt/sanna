import Link from "next/link"

import { buttonVariants } from "@/shared/ui/button"
import { primaryNav, site, whatsappLink } from "@/modules/site/domain/site"
import { cn } from "@/shared/lib/utils"
import { MobileNav } from "./mobile-nav"
import { Calendar, CalendarCheck } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <a
        href="#contingut"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Saltar al contingut
      </a>
      <div className="relative container-sanna flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 flex-col leading-none">
          <span className="font-heading text-3xl tracking-[0.18em] text-primary">
            SANNA
          </span>
          <span className="mt-1 text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
            Benestar i bellesa orgànica
          </span>
        </Link>
        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Navegació principal"
        >
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-foreground/80 transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(
              "Hola Sanna, voldria reservar una sessió al centre de Palamós."
            )}
            className={cn(
              buttonVariants({ size: "lg" }),
              "hidden sm:inline-flex"
            )}
            target="_blank"
            rel="noreferrer"
          >
            <CalendarCheck />
            Reservar
          </a>
          <MobileNav />
        </div>
        <span className="sr-only">{site.legalName}</span>
      </div>
    </header>
  )
}
