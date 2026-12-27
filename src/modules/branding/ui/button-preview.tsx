"use client"

import Link from "next/link"
import { CalendarCheck, ArrowRight } from "lucide-react"

import { Button, buttonVariants } from "@/shared/ui/button"
import { cn } from "@/shared/lib/utils"

const variants = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "link",
  "wa",
] as const

const sizes = ["xs", "sm", "default", "lg"] as const

export function ButtonPreview() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium">Variants</p>
        <div className="flex flex-wrap gap-3">
          {variants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium">Mides</p>
        <div className="flex flex-wrap items-center gap-3">
          {sizes.map((size) => (
            <Button key={size} size={size}>
              {size}
            </Button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium">Amb icona i estats</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg">
            <CalendarCheck data-icon="inline-start" />
            Reservar
          </Button>
          <Button variant="outline">
            Continuar
            <ArrowRight data-icon="inline-end" />
          </Button>
          <Button disabled>Desactivat</Button>
          <Link
            href="/contacta/"
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
          >
            Enllaç amb aspecte de botó
          </Link>
        </div>
      </div>
    </div>
  )
}
