"use client"

import { FormEvent, useEffect, useState } from "react"
import Link from "next/link"

import { formatCents } from "@/shared/domain/money"
import { Alert, AlertDescription } from "@/shared/ui/alert"
import { Badge } from "@/shared/ui/badge"
import { Button } from "@/shared/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/shared/ui/empty"
import { Field, FieldGroup, FieldLabel } from "@/shared/ui/field"
import { Input } from "@/shared/ui/input"
import { Skeleton } from "@/shared/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table"

type AccountState = {
  customer: { name: string; email: string } | null
  orders: { public_id: string; status: string; total_cents: number }[]
  bookings: { starts_at: string; status: string; name: string | null }[]
  gifts: { code_last4: string; balance_cents: number; status: string }[]
  reviews: { productName: string; publicId: string; href: string }[]
}

export function AccountPanel() {
  const [state, setState] = useState<AccountState | null>(null)
  const [error, setError] = useState("")

  async function load() {
    const response = await fetch("/api/commerce/account/")
    setState((await response.json()) as AccountState)
  }

  useEffect(() => {
    let cancelled = false
    void fetch("/api/commerce/account/")
      .then((response) => response.json())
      .then((payload: AccountState) => {
        if (!cancelled) {
          setState(payload)
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function submit(
    action: "login" | "register",
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const response = await fetch("/api/commerce/account/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action,
        email: String(data.get("email") ?? ""),
        password: String(data.get("password") ?? ""),
        name: String(data.get("name") ?? ""),
        phone: String(data.get("phone") ?? ""),
      }),
    })
    const payload = (await response.json()) as { ok?: boolean; error?: string }
    if (!payload.ok) {
      setError(payload.error ?? "No s'ha pogut continuar.")
      return
    }
    setError("")
    await load()
  }

  if (!state) {
    return (
      <div className="grid gap-8 md:grid-cols-2">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    )
  }

  if (!state.customer) {
    return (
      <div className="flex flex-col gap-6">
        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">Entrar</CardTitle>
            </CardHeader>
            <form onSubmit={(event) => submit("login", event)}>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="login-email">Correu</FieldLabel>
                    <Input
                      id="login-email"
                      name="email"
                      type="email"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="login-password">
                      Contrasenya
                    </FieldLabel>
                    <Input
                      id="login-password"
                      name="password"
                      type="password"
                      required
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
              <CardFooter>
                <Button type="submit" size="lg">
                  Entrar
                </Button>
              </CardFooter>
            </form>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Crear compte</CardTitle>
            </CardHeader>
            <form onSubmit={(event) => submit("register", event)}>
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="register-name">Nom</FieldLabel>
                    <Input id="register-name" name="name" required />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="register-phone">Telèfon</FieldLabel>
                    <Input id="register-phone" name="phone" required />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="register-email">Correu</FieldLabel>
                    <Input
                      id="register-email"
                      name="email"
                      type="email"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="register-password">
                      Contrasenya
                    </FieldLabel>
                    <Input
                      id="register-password"
                      name="password"
                      type="password"
                      required
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
              <CardFooter>
                <Button type="submit" size="lg">
                  Crear compte
                </Button>
              </CardFooter>
            </form>
          </Card>
        </div>
        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4">
        <p>Hola, {state.customer.name || state.customer.email}</p>
        <Button
          type="button"
          variant="outline"
          onClick={async () => {
            await fetch("/api/commerce/account/", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "logout" }),
            })
            await load()
          }}
        >
          Sortir
        </Button>
      </div>
      <section className="flex flex-col gap-3">
        <h2 className="text-3xl">Comandes</h2>
        {state.orders.length === 0 ? (
          <Empty className="border border-dashed">
            <EmptyHeader>
              <EmptyTitle>Encara no hi ha comandes</EmptyTitle>
              <EmptyDescription>
                Quan compris o reservis, les veuràs aquí.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Comanda</TableHead>
                <TableHead>Estat</TableHead>
                <TableHead>Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {state.orders.map((order) => (
                <TableRow key={order.public_id}>
                  <TableCell>{order.public_id}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{order.status}</Badge>
                  </TableCell>
                  <TableCell>{formatCents(order.total_cents)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-3xl">Cites</h2>
        {state.bookings.length === 0 ? (
          <Empty className="border border-dashed">
            <EmptyHeader>
              <EmptyTitle>Encara no hi ha cites</EmptyTitle>
              <EmptyDescription>
                Les reserves confirmades apareixeran en aquest llistat.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tractament</TableHead>
                <TableHead>Estat</TableHead>
                <TableHead>Quan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {state.bookings.map((booking, index) => (
                <TableRow key={`${booking.starts_at}-${index}`}>
                  <TableCell>{booking.name}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{booking.status}</Badge>
                  </TableCell>
                  <TableCell>
                    {new Date(booking.starts_at).toLocaleString("ca-ES")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-3xl">Valoracions pendents</h2>
        {(state.reviews ?? []).length === 0 ? (
          <Empty className="border border-dashed">
            <EmptyHeader>
              <EmptyTitle>No hi ha valoracions pendents</EmptyTitle>
              <EmptyDescription>
                Quan una compra es pugui valorar, l&apos;enllaç d&apos;un sol ús
                apareixerà aquí.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="flex flex-col gap-3">
            {state.reviews.map((review) => (
              <li
                key={review.href}
                className="flex flex-wrap items-center justify-between gap-3"
              >
                <span>
                  {review.productName} · {review.publicId}
                </span>
                <Button
                  render={<Link href={review.href} />}
                  nativeButton={false}
                  variant="outline"
                >
                  Valorar
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-3xl">Targetes regal</h2>
        {state.gifts.length === 0 ? (
          <Empty className="border border-dashed">
            <EmptyHeader>
              <EmptyTitle>Encara no hi ha targetes</EmptyTitle>
              <EmptyDescription>
                Les targetes regal associades al compte es mostraran aquí.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Codi</TableHead>
                <TableHead>Saldo</TableHead>
                <TableHead>Estat</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {state.gifts.map((gift) => (
                <TableRow key={gift.code_last4}>
                  <TableCell>****{gift.code_last4}</TableCell>
                  <TableCell>{formatCents(gift.balance_cents)}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{gift.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
    </div>
  )
}
