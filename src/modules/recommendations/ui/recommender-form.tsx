"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"

import { recommendationQuestions } from "@/modules/recommendations/domain/questionnaire"
import { productHref, type CatalogProduct } from "@/modules/catalog/domain/product"
import { formatCents, effectivePriceCents } from "@/shared/domain/money"
import { Alert, AlertDescription } from "@/shared/ui/alert"
import { Button } from "@/shared/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/shared/ui/field"
import { RadioGroup, RadioGroupItem } from "@/shared/ui/radio-group"
import { Spinner } from "@/shared/ui/spinner"

export function RecommenderForm() {
  const [products, setProducts] = useState<CatalogProduct[]>([])
  const [crossSells, setCrossSells] = useState<CatalogProduct[]>([])
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setError("")
    const response = await fetch("/api/commerce/recommend/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        need: answers.need ?? "",
        skin: answers.skin ?? "",
        moment: answers.moment ?? "",
        budget: answers.budget ?? "",
      }),
    })
    const payload = (await response.json()) as {
      ok?: boolean
      products?: CatalogProduct[]
      crossSells?: CatalogProduct[]
      error?: string
    }
    if (!payload.ok) {
      setError(payload.error ?? "No s'ha pogut recomanar.")
      setPending(false)
      return
    }
    setProducts(payload.products ?? [])
    setCrossSells(payload.crossSells ?? [])
    setPending(false)
  }

  return (
    <div className="flex flex-col gap-8">
      <form onSubmit={onSubmit} className="flex flex-col gap-6">
        <FieldGroup>
          {recommendationQuestions.map((question) => (
            <FieldSet key={question.id}>
              <FieldLegend>{question.prompt}</FieldLegend>
              <RadioGroup
                name={question.id}
                required
                value={answers[question.id] ?? ""}
                onValueChange={(value) =>
                  setAnswers((current) => ({
                    ...current,
                    [question.id]: String(value),
                  }))
                }
              >
                {question.options.map((option) => (
                  <Field key={option.id} orientation="horizontal">
                    <RadioGroupItem
                      value={option.id}
                      id={`${question.id}-${option.id}`}
                    />
                    <FieldLabel htmlFor={`${question.id}-${option.id}`}>
                      {option.label}
                    </FieldLabel>
                  </Field>
                ))}
              </RadioGroup>
            </FieldSet>
          ))}
        </FieldGroup>
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? <Spinner data-icon="inline-start" /> : null}
          Veure recomanacions
        </Button>
        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}
      </form>
      {products.length > 0 ? (
        <section className="flex flex-col gap-4">
          <h2 className="text-3xl">Tractaments i productes recomanats</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <li key={product.id}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">{product.name}</CardTitle>
                    <CardDescription>{product.summary}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-primary">
                      {formatCents(
                        effectivePriceCents(
                          product.priceCents,
                          product.salePriceCents
                        )
                      )}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      render={<Link href={productHref(product)} />}
                      nativeButton={false}
                      variant="outline"
                    >
                      Veure
                    </Button>
                  </CardFooter>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {crossSells.length > 0 ? (
        <section className="flex flex-col gap-4">
          <h2 className="text-3xl">Altres opcions del catàleg</h2>
          <ul className="flex flex-col gap-2">
            {crossSells.map((product) => (
              <li key={product.id}>
                <Button
                  render={<Link href={productHref(product)} />}
                  nativeButton={false}
                  variant="link"
                >
                  {product.name}
                </Button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
