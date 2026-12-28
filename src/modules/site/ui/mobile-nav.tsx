"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu } from "lucide-react"

import { Button, buttonVariants } from "@/shared/ui/button"
import { headerNav, site, whatsappLink } from "@/modules/site/domain/site"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/ui/sheet"
import { cn } from "@/shared/lib/utils"

export function MobileNav() {
  const [open, setOpen] = useState(false)

  function close() {
    setOpen(false)
  }

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={<Button type="button" variant="outline" size="icon" />}
        >
          <Menu />
          <span className="sr-only">Obrir menú</span>
        </SheetTrigger>
        <SheetContent side="right" className="w-full sm:max-w-sm">
          <SheetHeader>
            <SheetTitle>Menú</SheetTitle>
            <SheetDescription>
              Tractaments, botiga i contacte de Sanna a Palamós.
            </SheetDescription>
          </SheetHeader>
          <nav
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4"
            aria-label="Navegació mòbil"
          >
            {headerNav.groups.map((group) => (
              <div key={group.label} className="flex flex-col gap-1">
                <p className="px-3 text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  {group.label}
                </p>
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-3 py-2 text-base hover:bg-muted"
                    onClick={close}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
            {headerNav.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 text-base hover:bg-muted"
                onClick={close}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/compte/"
              className="rounded-xl px-3 py-2 text-base hover:bg-muted"
              onClick={close}
            >
              El meu compte
            </Link>
            <Link
              href="/cistella/"
              className="rounded-xl px-3 py-2 text-base hover:bg-muted"
              onClick={close}
            >
              Cistella
            </Link>
          </nav>
          <SheetFooter>
            <Link
              href="/botiga/"
              className={cn(buttonVariants({ size: "lg" }), "w-full")}
              onClick={close}
            >
              Reservar o comprar
            </Link>
            <a
              href={whatsappLink(
                "Hola Sanna, voldria reservar una sessió al centre de Palamós."
              )}
              className="px-3 py-2 text-sm text-muted-foreground"
              target="_blank"
              rel="noreferrer"
            >
              Reservar per WhatsApp
            </a>
            <a
              href={`tel:${site.phoneTel}`}
              className="px-3 py-2 text-sm text-muted-foreground"
            >
              {site.phoneDisplay}
            </a>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  )
}
