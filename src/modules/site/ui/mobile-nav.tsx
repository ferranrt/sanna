"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

import { buttonVariants } from "@/shared/ui/button"
import { primaryNav, site, whatsappLink } from "@/modules/site/domain/site"
import { cn } from "@/shared/lib/utils"

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <div className="md:hidden">
      <button
        type="button"
        className={cn(buttonVariants({ variant: "outline", size: "icon" }))}
        aria-expanded={open}
        aria-controls="menu-mobil"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X /> : <Menu />}
        <span className="sr-only">{open ? "Tancar menú" : "Obrir menú"}</span>
      </button>
      {open ? (
        <div
          id="menu-mobil"
          className="absolute inset-x-0 top-full border-b border-border bg-background/95 px-4 py-4 shadow-sm backdrop-blur"
        >
          <nav className="flex flex-col gap-1" aria-label="Navegació mòbil">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 text-base hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={whatsappLink(
                "Hola Sanna, voldria reservar una sessió al centre de Palamós."
              )}
              className={cn(buttonVariants({ size: "lg" }), "mt-2")}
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
          </nav>
        </div>
      ) : null}
    </div>
  )
}
