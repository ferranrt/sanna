"use client"

import { FormEvent, useEffect, useState } from "react"

import { formatCents } from "@/shared/domain/money"
import { Alert, AlertDescription } from "@/shared/ui/alert"
import { Badge } from "@/shared/ui/badge"
import { Button } from "@/shared/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"
import { Checkbox } from "@/shared/ui/checkbox"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs"

type Panel = {
  staff: { email: string; name: string } | null
  needsSetup?: boolean
  dashboard?: { orders: number; bookings: number; pendingReviews: number; lowStock: number }
  products?: {
    id: number
    name: string
    priceCents: number
    salePriceCents: number | null
    stock: number | null
    published: boolean
  }[]
  orders?: { public_id: string; name: string; status: string; total_cents: number }[]
  bookings?: { id: string; starts_at: string; status: string; product_name: string | null }[]
  reviews?: { id: string; author_name: string; rating: number; body: string; product_name: string }[]
  hours?: { weekday: number; opens_at: string; closes_at: string }[]
  gifts?: { code_last4: string; balance_cents: number; status: string }[]
  settings?: { shipping_cents: number; hold_minutes: number; cancel_hours: number }
}

const weekdays = ["Diumenge", "Dilluns", "Dimarts", "Dimecres", "Dijous", "Divendres", "Dissabte"]

export function GestioPanel() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const [error, setError] = useState("")

  async function load() {
    const response = await fetch("/api/gestio/")
    setPanel((await response.json()) as Panel)
  }

  useEffect(() => {
    let cancelled = false
    void fetch("/api/gestio/")
      .then((response) => response.json())
      .then((payload: Panel) => {
        if (!cancelled) {
          setPanel(payload)
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function post(body: Record<string, unknown>) {
    const response = await fetch("/api/gestio/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
    const payload = (await response.json()) as { ok?: boolean; error?: string }
    if (!payload.ok) {
      setError(payload.error ?? "No s'ha pogut desar.")
      return
    }
    setError("")
    await load()
  }

  if (!panel) {
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-40 w-full" />
      </div>
    )
  }

  if (!panel.staff) {
    return (
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle className="text-4xl">
            {panel.needsSetup ? "Crear accés del personal" : "Gestió Sanna"}
          </CardTitle>
        </CardHeader>
        <form
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            void post({
              action: panel.needsSetup ? "setup" : "login",
              email: String(data.get("email") ?? ""),
              name: String(data.get("name") ?? ""),
              password: String(data.get("password") ?? ""),
            })
          }}
        >
          <CardContent>
            <FieldGroup>
              {panel.needsSetup ? (
                <Field>
                  <FieldLabel htmlFor="staff-name">Nom</FieldLabel>
                  <Input id="staff-name" name="name" />
                </Field>
              ) : null}
              <Field>
                <FieldLabel htmlFor="staff-email">Correu</FieldLabel>
                <Input id="staff-email" name="email" type="email" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="staff-password">Contrasenya</FieldLabel>
                <Input
                  id="staff-password"
                  name="password"
                  type="password"
                  required
                />
              </Field>
              {error ? (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              ) : null}
            </FieldGroup>
          </CardContent>
          <CardFooter>
            <Button type="submit" size="lg">
              {panel.needsSetup ? "Crear compte" : "Entrar"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-4xl">Gestió Sanna</h1>
        <Button
          type="button"
          variant="outline"
          onClick={() => post({ action: "logout" })}
        >
          Sortir
        </Button>
      </div>
      {error ? (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
      <section className="grid gap-4 md:grid-cols-4">
        <Card size="sm">
          <CardHeader>
            <CardDescription>Comandes</CardDescription>
            <CardTitle className="text-3xl">{panel.dashboard?.orders}</CardTitle>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>Cites</CardDescription>
            <CardTitle className="text-3xl">{panel.dashboard?.bookings}</CardTitle>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>Valoracions pendents</CardDescription>
            <CardTitle className="text-3xl">
              {panel.dashboard?.pendingReviews}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card size="sm">
          <CardHeader>
            <CardDescription>Poc estoc</CardDescription>
            <CardTitle className="text-3xl">{panel.dashboard?.lowStock}</CardTitle>
          </CardHeader>
        </Card>
      </section>
      <Tabs defaultValue="cataleg">
        <TabsList className="flex h-auto w-full flex-wrap">
          <TabsTrigger value="cataleg">Catàleg</TabsTrigger>
          <TabsTrigger value="comandes">Comandes</TabsTrigger>
          <TabsTrigger value="cites">Cites</TabsTrigger>
          <TabsTrigger value="horari">Horari</TabsTrigger>
          <TabsTrigger value="tarifes">Tarifes</TabsTrigger>
          <TabsTrigger value="valoracions">Valoracions</TabsTrigger>
          <TabsTrigger value="regals">Targetes regal</TabsTrigger>
        </TabsList>
        <TabsContent value="cataleg" className="flex flex-col gap-4 pt-4">
          {panel.products?.map((product) => (
            <Card key={product.id}>
              <CardHeader>
                <CardTitle>{product.name}</CardTitle>
              </CardHeader>
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  const data = new FormData(event.currentTarget)
                  void post({
                    action: "product",
                    id: product.id,
                    priceCents: Math.round(Number(data.get("price")) * 100),
                    salePriceCents:
                      String(data.get("sale") ?? "") === ""
                        ? ""
                        : Math.round(Number(data.get("sale")) * 100),
                    stock: String(data.get("stock") ?? ""),
                    published: data.get("published") === "on",
                  })
                }}
              >
                <CardContent>
                  <FieldGroup className="grid gap-4 md:grid-cols-4">
                    <Field>
                      <FieldLabel htmlFor={`price-${product.id}`}>Preu</FieldLabel>
                      <Input
                        id={`price-${product.id}`}
                        name="price"
                        defaultValue={(product.priceCents / 100).toFixed(2)}
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor={`sale-${product.id}`}>Oferta</FieldLabel>
                      <Input
                        id={`sale-${product.id}`}
                        name="sale"
                        defaultValue={
                          product.salePriceCents != null
                            ? (product.salePriceCents / 100).toFixed(2)
                            : ""
                        }
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor={`stock-${product.id}`}>Estoc</FieldLabel>
                      <Input
                        id={`stock-${product.id}`}
                        name="stock"
                        defaultValue={product.stock ?? ""}
                      />
                    </Field>
                    <Field orientation="horizontal" className="items-end pb-1">
                      <Checkbox
                        id={`published-${product.id}`}
                        name="published"
                        defaultChecked={product.published}
                      />
                      <FieldLabel htmlFor={`published-${product.id}`}>
                        Publicat
                      </FieldLabel>
                    </Field>
                  </FieldGroup>
                </CardContent>
                <CardFooter>
                  <Button type="submit" size="sm">
                    Desar
                  </Button>
                </CardFooter>
              </form>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="comandes" className="pt-4">
          {(panel.orders?.length ?? 0) === 0 ? (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyTitle>No hi ha comandes</EmptyTitle>
                <EmptyDescription>
                  Les comandes noves apareixeran en aquesta taula.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Comanda</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Estat</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {panel.orders?.map((order) => (
                  <TableRow key={order.public_id}>
                    <TableCell>{order.public_id}</TableCell>
                    <TableCell>{order.name}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{order.status}</Badge>
                    </TableCell>
                    <TableCell>{formatCents(order.total_cents)}</TableCell>
                    <TableCell>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          post({
                            action: "order",
                            publicId: order.public_id,
                            status: "fulfilled",
                          })
                        }
                      >
                        Marcar completada
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </TabsContent>
        <TabsContent value="cites" className="pt-4">
          {(panel.bookings?.length ?? 0) === 0 ? (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyTitle>No hi ha cites</EmptyTitle>
                <EmptyDescription>
                  Les reserves confirmades es llistaran aquí.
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
                {panel.bookings?.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell>{booking.product_name}</TableCell>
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
        </TabsContent>
        <TabsContent value="horari" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Horari setmanal</CardTitle>
            </CardHeader>
            <form
              onSubmit={(event) => {
                event.preventDefault()
                const data = new FormData(event.currentTarget)
                const hours = weekdays.flatMap((_, weekday) => {
                  if (data.get(`closed-${weekday}`) === "on") {
                    return []
                  }
                  return [
                    {
                      weekday,
                      opensAt: String(data.get(`opens-${weekday}`) ?? "10:00"),
                      closesAt: String(data.get(`closes-${weekday}`) ?? "19:00"),
                    },
                  ]
                })
                void post({ action: "hours", hours })
              }}
            >
              <CardContent>
                <FieldGroup>
                  {weekdays.map((label, weekday) => {
                    const hour = panel.hours?.find((item) => item.weekday === weekday)
                    return (
                      <Field
                        key={label}
                        orientation="responsive"
                        className="md:grid md:grid-cols-[8rem_1fr_1fr_auto] md:items-end"
                      >
                        <FieldLabel>{label}</FieldLabel>
                        <Input
                          name={`opens-${weekday}`}
                          defaultValue={hour?.opens_at.slice(0, 5) ?? "10:00"}
                          aria-label={`${label} obertura`}
                        />
                        <Input
                          name={`closes-${weekday}`}
                          defaultValue={hour?.closes_at.slice(0, 5) ?? "19:00"}
                          aria-label={`${label} tancament`}
                        />
                        <Field orientation="horizontal">
                          <Checkbox
                            id={`closed-${weekday}`}
                            name={`closed-${weekday}`}
                            defaultChecked={!hour}
                          />
                          <FieldLabel htmlFor={`closed-${weekday}`}>
                            Tancat
                          </FieldLabel>
                        </Field>
                      </Field>
                    )
                  })}
                </FieldGroup>
              </CardContent>
              <CardFooter>
                <Button type="submit" size="sm">
                  Desar horari
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
        <TabsContent value="tarifes" className="pt-4">
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Tarifes</CardTitle>
            </CardHeader>
            <form
              onSubmit={(event) => {
                event.preventDefault()
                const data = new FormData(event.currentTarget)
                void post({
                  action: "settings",
                  shippingCents: Math.round(Number(data.get("shipping")) * 100),
                  holdMinutes: Number(data.get("hold")),
                  cancelHours: Number(data.get("cancel")),
                })
              }}
            >
              <CardContent>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="shipping">Enviament (€)</FieldLabel>
                    <Input
                      id="shipping"
                      name="shipping"
                      defaultValue={(
                        (panel.settings?.shipping_cents ?? 495) / 100
                      ).toFixed(2)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="hold">
                      Minuts de retenció de l&apos;horari
                    </FieldLabel>
                    <Input
                      id="hold"
                      name="hold"
                      defaultValue={panel.settings?.hold_minutes ?? 10}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="cancel">Hores per cancel·lar</FieldLabel>
                    <Input
                      id="cancel"
                      name="cancel"
                      defaultValue={panel.settings?.cancel_hours ?? 24}
                    />
                  </Field>
                </FieldGroup>
              </CardContent>
              <CardFooter>
                <Button type="submit" size="sm">
                  Desar tarifes
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
        <TabsContent value="valoracions" className="flex flex-col gap-4 pt-4">
          {(panel.reviews?.length ?? 0) === 0 ? (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyTitle>No hi ha valoracions pendents</EmptyTitle>
                <EmptyDescription>
                  Les valoracions noves apareixeran aquí per revisar-les.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            panel.reviews?.map((review) => (
              <Card key={review.id}>
                <CardHeader>
                  <CardTitle>
                    {review.product_name} · {review.author_name}
                  </CardTitle>
                  <CardDescription>{review.rating}/5</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>{review.body}</p>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={() =>
                      post({
                        action: "review",
                        id: Number(review.id),
                        status: "approved",
                      })
                    }
                  >
                    Aprovar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      post({
                        action: "review",
                        id: Number(review.id),
                        status: "rejected",
                      })
                    }
                  >
                    Rebutjar
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </TabsContent>
        <TabsContent value="regals" className="pt-4">
          {(panel.gifts?.length ?? 0) === 0 ? (
            <Empty className="border border-dashed">
              <EmptyHeader>
                <EmptyTitle>No hi ha targetes regal</EmptyTitle>
                <EmptyDescription>
                  Les targetes emeses es mostraran en aquesta taula.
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
                {panel.gifts?.map((gift) => (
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
        </TabsContent>
      </Tabs>
    </div>
  )
}
