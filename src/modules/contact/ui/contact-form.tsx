"use client"

import { FormEvent, useState } from "react"

import { buttonVariants } from "@/shared/ui/button"
import { contactInterests } from "@/modules/contact/domain/contact"
import { cn } from "@/shared/lib/utils"

type Status = "idle" | "sending" | "sent" | "error"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    setStatus("sending")
    setError("")

    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? ""),
          interest: String(data.get("interest") ?? ""),
          message: String(data.get("message") ?? ""),
          website: String(data.get("website") ?? ""),
          privacy: data.get("privacy") === "on",
        }),
      })

      const payload = (await response.json()) as {
        ok?: boolean
        error?: string
      }
      if (!response.ok || !payload.ok) {
        throw new Error(
          payload.error ??
            "No s'ha pogut enviar el missatge. Torna-ho a provar."
        )
      }

      form.reset()
      setStatus("sent")
    } catch (submitError) {
      setStatus("error")
      setError(
        submitError instanceof Error
          ? submitError.message
          : "No s'ha pogut enviar el missatge. Torna-ho a provar."
      )
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 rounded-[1.6rem] border border-border bg-card p-6"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Lloc web</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div>
        <label htmlFor="name" className="text-sm font-medium">
          Nom
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          maxLength={80}
          className="mt-1 h-11 w-full rounded-xl border border-input bg-background px-3"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium">
          Correu electrònic
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={120}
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
          maxLength={30}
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
          defaultValue={contactInterests[0]}
        >
          {contactInterests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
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
          minLength={10}
          maxLength={2000}
          rows={5}
          className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2"
        />
      </div>
      <label className="flex items-start gap-2 text-sm text-muted-foreground">
        <input
          type="checkbox"
          name="privacy"
          required
          className="mt-1 size-4 rounded border-input"
        />
        <span>
          Accepto que Sanna utilitzi aquestes dades per respondre la consulta,
          d&apos;acord amb la{" "}
          <a
            className="underline underline-offset-4"
            href="/politica-de-privacidad/"
          >
            política de privacitat
          </a>
          .
        </span>
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className={cn(buttonVariants({ size: "lg" }))}
      >
        {status === "sending" ? "Enviant..." : "Enviar missatge"}
      </button>
      {status === "sent" ? (
        <p className="text-sm text-muted-foreground">
          Hem rebut el teu missatge. Et respondrem al correu o al telèfon que
          ens has indicat.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm text-destructive">{error}</p>
      ) : null}
      {status === "idle" || status === "sending" ? (
        <p className="text-sm text-muted-foreground">
          El formulari envia la consulta per correu i Telegram. També pots
          escriure a info@sannabenestar.com o al WhatsApp 607 57 54 25.
        </p>
      ) : null}
    </form>
  )
}
