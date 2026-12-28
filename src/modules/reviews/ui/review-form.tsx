"use client"

import { FormEvent, useState } from "react"

import { Alert, AlertDescription } from "@/shared/ui/alert"
import { Button } from "@/shared/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/shared/ui/field"
import { Input } from "@/shared/ui/input"
import { Spinner } from "@/shared/ui/spinner"
import { Textarea } from "@/shared/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/toggle-group"

const ratings = ["5", "4", "3", "2", "1"] as const

export function ReviewForm({
  token,
  defaultName,
}: {
  token: string
  defaultName: string
}) {
  const [message, setMessage] = useState("")
  const [ok, setOk] = useState(false)
  const [pending, setPending] = useState(false)
  const [rating, setRating] = useState("5")

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setPending(true)
    const response = await fetch("/api/commerce/reviews/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token,
        authorName: String(data.get("authorName") ?? ""),
        rating: Number(rating),
        body: String(data.get("body") ?? ""),
      }),
    })
    const payload = (await response.json()) as { ok?: boolean; error?: string }
    setOk(Boolean(payload.ok))
    setMessage(
      payload.ok
        ? "Gràcies. La valoració es publicarà quan el centre la revisi."
        : (payload.error ?? "No s'ha pogut enviar.")
    )
    setPending(false)
  }

  if (ok) {
    return (
      <Alert>
        <AlertDescription>{message}</AlertDescription>
      </Alert>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="authorName">El teu nom</FieldLabel>
          <Input
            id="authorName"
            name="authorName"
            defaultValue={defaultName}
          />
        </Field>
        <Field>
          <FieldLabel>Valoració</FieldLabel>
          <ToggleGroup
            value={[rating]}
            onValueChange={(value) => {
              if (value[0]) setRating(value[0])
            }}
            variant="outline"
            spacing={2}
          >
            {ratings.map((value) => (
              <ToggleGroupItem key={value} value={value}>
                {value}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="review-body">Comentari</FieldLabel>
          <Textarea id="review-body" name="body" required />
        </Field>
      </FieldGroup>
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? <Spinner data-icon="inline-start" /> : null}
        Enviar valoració
      </Button>
      {message ? (
        <Alert variant="destructive">
          <AlertDescription>{message}</AlertDescription>
        </Alert>
      ) : null}
    </form>
  )
}
