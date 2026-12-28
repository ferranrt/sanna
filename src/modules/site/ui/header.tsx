import Link from "next/link"
import { CalendarCheck, ShoppingCart, UserRound } from "lucide-react"

import { site } from "@/modules/site/domain/site"
import { Button } from "@/shared/ui/button"
import { MobileNav } from "./mobile-nav"
import { SiteNav } from "./site-nav"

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
        <Link href="/" className="flex shrink-0 flex-col leading-none">
          <span className="font-heading text-3xl tracking-[0.18em] text-primary">
            SANNA
          </span>
          <span className="mt-1 text-[11px] tracking-[0.16em] whitespace-nowrap text-muted-foreground uppercase">
            Benestar i bellesa orgànica
          </span>
        </Link>
        <SiteNav />
        <div className="flex items-center gap-2">
          <Button
            render={<Link href="/compte/" />}
            nativeButton={false}
            variant="ghost"
            size="icon-lg"
            className="hidden md:inline-flex"
          >
            <UserRound />
            <span className="sr-only">El meu compte</span>
          </Button>
          <Button
            render={<Link href="/cistella/" />}
            nativeButton={false}
            variant="contrast"
            size="lg"
            className="hidden md:inline-flex"
          >
            <ShoppingCart data-icon="inline-start" />
            Cistella
          </Button>
          <Button
            render={<Link href="/botiga/" />}
            nativeButton={false}
            size="lg"
            className="hidden md:inline-flex"
          >
            <CalendarCheck data-icon="inline-start" />
            Reservar
          </Button>
          <MobileNav />
        </div>
        <span className="sr-only">{site.legalName}</span>
      </div>
    </header>
  )
}
