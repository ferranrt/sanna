"use client"

import { FormEvent, useState } from "react"

import { contactInterests } from "@/modules/contact/domain/contact"
import { Alert, AlertDescription } from "@/shared/ui/alert"
import { Button } from "@/shared/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"
import { Checkbox } from "@/shared/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/shared/ui/field"
import { Input } from "@/shared/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select"
import { Spinner } from "@/shared/ui/spinner"
import { Textarea } from "@/shared/ui/textarea"

type Status = "idle" | "sending" | "sent" | "error"

const interestItems = contactInterests.map((interest) => ({
  label: interest,
  value: interest,
}))

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [error, setError] = useState("")
  const [formKey, setFormKey] = useState(0)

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

      setFormKey((key) => key + 1)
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
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="text-3xl">Envia un missatge</h2>
        </CardTitle>
      </CardHeader>
      <form key={formKey} onSubmit={onSubmit}>
        <CardContent>
          <FieldGroup>
            <div className="sr-only" aria-hidden="true">
              <FieldLabel htmlFor="website">Lloc web</FieldLabel>
              <Input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <Field>
              <FieldLabel htmlFor="name">Nom</FieldLabel>
              <Input
                id="name"
                name="name"
                required
                autoComplete="name"
                maxLength={80}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Correu electrònic</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength={120}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="phone">Telèfon</FieldLabel>
              <Input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={30}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="interest">Què t&apos;interessa?</FieldLabel>
              <Select
                name="interest"
                items={interestItems}
                defaultValue={contactInterests[0]}
              >
                <SelectTrigger id="interest" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  <SelectGroup>
                    {interestItems.map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="message">Missatge</FieldLabel>
              <Textarea
                id="message"
                name="message"
                required
                minLength={10}
                maxLength={2000}
                rows={5}
              />
            </Field>
            <Field orientation="horizontal">
              <Checkbox id="privacy" name="privacy" required />
              <FieldLabel htmlFor="privacy" className="font-normal">
                Accepto que Sanna utilitzi aquestes dades per respondre la
                consulta, d&apos;acord amb la{" "}
                <a
                  className="underline underline-offset-4"
                  href="/politica-de-privacidad/"
                >
                  política de privacitat
                </a>
                .
              </FieldLabel>
            </Field>
            {status === "sent" ? (
              <Alert>
                <AlertDescription>
                  Hem rebut el teu missatge. Et respondrem al correu o al
                  telèfon que ens has indicat.
                </AlertDescription>
              </Alert>
            ) : null}
            {status === "error" ? (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}
            {status === "idle" || status === "sending" ? (
              <FieldDescription>
                Enviarem la consulta al centre. També pots escriure a
                info@sannabenestar.com o al WhatsApp 607 57 54 25.
              </FieldDescription>
            ) : null}
          </FieldGroup>
        </CardContent>
        <CardFooter>
          <Button type="submit" size="lg" disabled={status === "sending"}>
            {status === "sending" ? <Spinner data-icon="inline-start" /> : null}
            {status === "sending" ? "Enviant..." : "Enviar missatge"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
