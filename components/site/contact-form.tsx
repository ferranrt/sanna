"use client"

import { FormEvent, useState } from "react"

import { buttonVariants } from "@/components/ui/button"
import { whatsappLink } from "@/lib/site"
import { cn } from "@/lib/utils"

export function ContactForm() {
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const phone = String(data.get("phone") ?? "").trim()
    const interest = String(data.get("interest") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()

    const text = [
      `Hola Sanna, sóc ${name}.`,
      phone ? `El meu telèfon és ${phone}.` : null,
      interest ? `M'interessa: ${interest}.` : null,
      message,
    ]
      .filter(Boolean)
      .join(" ")

    window.open(whatsappLink(text), "_blank", "noopener,noreferrer")
    setSent(true)
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-[1.6rem] border border-border bg-card p-6"
    >
      <div>
        <label htmlFor="name" className="text-sm font-medium">
          Nom
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="mt-1 h-11 w-full rounded-xl border border-input bg-background px-3"
        />
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-medium">
          Telèfon
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className="mt-1 h-11 w-full rounded-xl border border-input bg-background px-3"
        />
      </div>
      <div>
        <label htmlFor="interest" className="text-sm font-medium">
          Què t&apos;interessa?
        </label>
        <select
          id="interest"
          name="interest"
          className="mt-1 h-11 w-full rounded-xl border border-input bg-background px-3"
          defaultValue="Reservar un tractament"
        >
          <option>Reservar un tractament</option>
          <option>Ritual o DuoRelax</option>
          <option>Assessorament de cosmètica</option>
          <option>Xec regal</option>
          <option>Altres</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Missatge
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2"
        />
      </div>
      <button type="submit" className={cn(buttonVariants({ size: "lg" }))}>
        Enviar per WhatsApp
      </button>
      {sent ? (
        <p className="text-sm text-muted-foreground">
          S&apos;ha obert WhatsApp amb el teu missatge. Si no s&apos;ha obert,
          escriu-nos al 607 57 54 25.
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          El formulari prepara el missatge i l&apos;obre a WhatsApp. També pots
          escriure a info@sannabenestar.com.
        </p>
      )}
    </form>
  )
}
