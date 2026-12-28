"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ShoppingBagIcon } from "lucide-react"

import type { CartView } from "@/modules/commerce/domain/cart"
import { formatCents } from "@/shared/domain/money"
import { LandingPicture } from "@/modules/site/ui/landing-picture"
import { Alert, AlertDescription } from "@/shared/ui/alert"
import { Button } from "@/shared/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/shared/ui/button-group"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/ui/empty"
import { Separator } from "@/shared/ui/separator"
import { Skeleton } from "@/shared/ui/skeleton"

function formatBooking(startsAt: string) {
  return new Intl.DateTimeFormat("ca-ES", {
    timeZone: "Europe/Madrid",
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(startsAt))
}

export function CartPanel() {
  const [cart, setCart] = useState<CartView | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    let cancelled = false
    void fetch("/api/commerce/cart/")
      .then((response) => response.json())
      .then((payload: { ok?: boolean; cart?: CartView }) => {
        if (!cancelled && payload.cart) {
          setCart(payload.cart)
        }
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function updateQuantity(itemId: number, quantity: number) {
    const response = await fetch("/api/commerce/cart/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, quantity }),
    })
    const payload = (await response.json()) as {
      ok?: boolean
      cart?: CartView
      error?: string
    }
    if (!payload.ok) {
      setError(payload.error ?? "No s'ha pogut actualitzar.")
      return
    }
    setError("")
    setCart(payload.cart ?? null)
  }

  if (!cart) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col gap-3">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
        <Skeleton className="h-48 w-full" />
      </div>
    )
  }

  if (cart.items.length === 0) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ShoppingBagIcon />
          </EmptyMedia>
          <EmptyTitle>La cistella és buida</EmptyTitle>
          <EmptyDescription>
            Afegeix un tractament, un producte o una targeta regal.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button
            render={<Link href="/botiga/" />}
            nativeButton={false}
            size="lg"
          >
            Anar a la botiga
          </Button>
        </EmptyContent>
      </Empty>
    )
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
      <ul className="flex flex-col">
        {cart.items.map((item) => (
          <li
            key={item.id}
            className="flex gap-4 border-b py-4"
          >
            {item.imagePath ? (
              <LandingPicture
                src={item.imagePath}
                alt=""
                aspect="square"
                className="size-20 shrink-0 rounded-lg border-0"
              />
            ) : (
              <div className="size-20 shrink-0 rounded-lg bg-muted" />
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.bookingStartsAt
                    ? formatBooking(item.bookingStartsAt)
                    : formatCents(item.unitPriceCents)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-sm font-medium">
                  {formatCents(item.unitPriceCents * item.quantity)}
                </p>
                {item.type === "physical" ? (
                  <ButtonGroup>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </Button>
                    <ButtonGroupText>{item.quantity}</ButtonGroupText>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </Button>
                  </ButtonGroup>
                ) : (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => updateQuantity(item.id, 0)}
                  >
                    Treure
                  </Button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Card className="lg:sticky lg:top-24">
        <CardHeader>
          <CardTitle className="text-2xl">Resum</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatCents(cart.subtotalCents)}</span>
          </p>
          {cart.hasPhysical ? (
            <p className="flex justify-between text-sm">
              <span>Enviament</span>
              <span>
                {cart.fulfillment === "shipping"
                  ? formatCents(cart.shippingCents)
                  : "Es tria al checkout"}
              </span>
            </p>
          ) : null}
          {cart.discountCents > 0 ? (
            <p className="flex justify-between text-sm">
              <span>Targeta regal</span>
              <span>−{formatCents(cart.discountCents)}</span>
            </p>
          ) : null}
          <Separator />
          <p className="flex justify-between font-medium">
            <span>Total</span>
            <span>{formatCents(cart.totalCents)}</span>
          </p>
          {error ? (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          ) : null}
        </CardContent>
        <CardFooter className="flex flex-col items-stretch gap-3">
          <Button
            render={<Link href="/checkout/" />}
            nativeButton={false}
            size="lg"
            className="w-full"
          >
            Continuar
          </Button>
          {cart.hasBookable ? (
            <Button
              render={<Link href="/botiga/?tipus=bookable" />}
              nativeButton={false}
              variant="outline"
              className="w-full"
            >
              Afegir un altre tractament
            </Button>
          ) : null}
        </CardFooter>
      </Card>
    </div>
  )
}
