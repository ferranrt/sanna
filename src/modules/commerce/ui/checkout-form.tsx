"use client"

import { FormEvent, useEffect, useState } from "react"
import Link from "next/link"

import type { CartItem, CartView } from "@/modules/commerce/domain/cart"
import { site } from "@/modules/site/domain/site"
import { LandingPicture } from "@/modules/site/ui/landing-picture"
import { formatCents } from "@/shared/domain/money"
import { Alert, AlertDescription } from "@/shared/ui/alert"
import { Button } from "@/shared/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card"
import { Checkbox } from "@/shared/ui/checkbox"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/shared/ui/drawer"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/shared/ui/empty"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/shared/ui/field"
import { Input } from "@/shared/ui/input"
import { RadioGroup, RadioGroupItem } from "@/shared/ui/radio-group"
import { Separator } from "@/shared/ui/separator"
import { Skeleton } from "@/shared/ui/skeleton"
import { Spinner } from "@/shared/ui/spinner"
import { Textarea } from "@/shared/ui/textarea"
import { ButtonGroup } from "@/shared/ui/button-group"

type Step = "summary" | "contact" | "delivery" | "payment"

type FieldErrors = {
  email?: string
  name?: string
  phone?: string
  shippingAddress?: string
  shippingCity?: string
  shippingPostalCode?: string
}

const stepLabels: Record<Step, string> = {
  summary: "Resum",
  contact: "Contacte",
  delivery: "Lliurament",
  payment: "Pagament",
}

const stepDescriptions: Record<Step, string> = {
  summary: "Revisa la comanda abans de continuar.",
  contact: "Necessitem aquestes dades per confirmar la compra.",
  delivery: "Tria recollida al centre o enviament.",
  payment: "Tria com vols pagar.",
}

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

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null)

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)")
    const update = () => setIsDesktop(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  return isDesktop
}

function CheckoutSummary({
  cart,
  giftCardCode,
  giftCardError,
  applyingGiftCard,
  idPrefix,
  onGiftCardCodeChange,
  onApplyGiftCard,
}: {
  cart: CartView
  giftCardCode: string
  giftCardError: string
  applyingGiftCard: boolean
  idPrefix: string
  onGiftCardCodeChange: (value: string) => void
  onApplyGiftCard: () => void
}) {
  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-4">
        {cart.items.map((item) => (
          <CheckoutLine key={item.id} item={item} />
        ))}
      </ul>
      <Separator />
      <Field>
        <FieldLabel htmlFor={`${idPrefix}-giftCardCode`}>
          Codi de descompte o targeta regal
        </FieldLabel>

        <ButtonGroup>
          <Input
            id={`${idPrefix}-giftCardCode`}
            name="giftCardCode"
            autoCapitalize="characters"
            autoCorrect="off"

            value={giftCardCode}
            onChange={(event) => onGiftCardCodeChange(event.target.value)}
          />
          <Button
            type="button"
            size="lg"
            variant="outline"
            disabled={applyingGiftCard || !giftCardCode.trim()}
            onClick={onApplyGiftCard}
          >
            {applyingGiftCard ? <Spinner data-icon="inline-start" /> : null}
            Aplicar
          </Button>
        </ButtonGroup>

        {cart.giftCardLast4 ? (
          <FieldDescription>
            Targeta acabada en {cart.giftCardLast4}
          </FieldDescription>
        ) : null}
        {giftCardError ? <FieldError>{giftCardError}</FieldError> : null}
      </Field>
      <Separator />
      <p className="flex justify-between text-sm">
        <span>Subtotal</span>
        <span>{formatCents(cart.subtotalCents)}</span>
      </p>
      {cart.hasPhysical ? (
        <p className="flex justify-between text-sm">
          <span>Lliurament</span>
          <span>
            {cart.fulfillment === "shipping"
              ? formatCents(cart.shippingCents)
              : cart.fulfillment === "pickup"
                ? "Recollida gratuïta"
                : "Es tria al lliurament"}
          </span>
        </p>
      ) : null}
      {cart.discountCents > 0 ? (
        <p className="flex justify-between text-sm">
          <span>Targeta regal</span>
          <span>−{formatCents(cart.discountCents)}</span>
        </p>
      ) : null}
      <p className="flex justify-between font-medium">
        <span>Total</span>
        <span>{formatCents(cart.totalCents)}</span>
      </p>
    </div>
  )
}

function CheckoutLine({ item }: { item: CartItem }) {
  return (
    <li className="flex gap-3">
      <div className="relative shrink-0">
        {item.imagePath ? (
          <LandingPicture
            src={item.imagePath}
            alt=""
            aspect="square"
            className="size-16 rounded-lg border-0"
          />
        ) : (
          <div className="size-16 rounded-lg bg-muted" />
        )}
        {item.quantity > 1 ? (
          <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-primary text-[11px] text-primary-foreground">
            {item.quantity}
          </span>
        ) : null}
      </div>
      <div className="min-w-0 flex-1">
        <p className="flex justify-between gap-3 text-sm">
          <span>{item.name}</span>
          <span>{formatCents(item.unitPriceCents * item.quantity)}</span>
        </p>
        {item.bookingStartsAt ? (
          <p className="text-sm text-muted-foreground">
            {formatBooking(item.bookingStartsAt)}
          </p>
        ) : null}
      </div>
    </li>
  )
}

export function CheckoutForm() {
  const isDesktop = useIsDesktop()
  const [cart, setCart] = useState<CartView | null>(null)
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [pending, setPending] = useState(false)
  const [step, setStep] = useState<Exclude<Step, "summary">>("contact")
  const [summaryDone, setSummaryDone] = useState(false)
  const [drawerDismissed, setDrawerDismissed] = useState(false)
  const [gift, setGift] = useState(false)
  const [giftOpen, setGiftOpen] = useState(false)
  const [fulfillment, setFulfillment] = useState<"pickup" | "shipping">(
    "pickup"
  )
  const [paymentMethod, setPaymentMethod] = useState("stripe")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [shippingName, setShippingName] = useState("")
  const [shippingAddress, setShippingAddress] = useState("")
  const [shippingCity, setShippingCity] = useState("")
  const [shippingPostalCode, setShippingPostalCode] = useState("")
  const [giftRecipientName, setGiftRecipientName] = useState("")
  const [giftRecipientEmail, setGiftRecipientEmail] = useState("")
  const [giftMessage, setGiftMessage] = useState("")
  const [giftCardCode, setGiftCardCode] = useState("")
  const [giftCardError, setGiftCardError] = useState("")
  const [applyingGiftCard, setApplyingGiftCard] = useState(false)

  useEffect(() => {
    void fetch("/api/commerce/cart/")
      .then((response) => response.json())
      .then((payload: { cart?: CartView }) => {
        const next = payload.cart ?? null
        setCart(next)
        if (next) {
          setGift(next.gift)
          setGiftOpen(next.gift)
          setFulfillment(
            next.fulfillment === "shipping" ? "shipping" : "pickup"
          )
        }
      })
  }, [])

  async function syncCart(patch: Record<string, unknown>) {
    const response = await fetch("/api/commerce/cart/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    })
    const payload = (await response.json()) as {
      cart?: CartView
      error?: string
    }
    if (payload.cart) {
      setCart(payload.cart)
    }
    if (!response.ok || payload.error) {
      throw new Error(payload.error ?? "No s'ha pogut actualitzar la cistella.")
    }
    return payload.cart ?? null
  }

  function stepsFor(next: CartView, mobile: boolean): Step[] {
    const checkoutSteps: Step[] = next.hasPhysical
      ? ["contact", "delivery", "payment"]
      : ["contact", "payment"]
    return mobile ? ["summary", ...checkoutSteps] : checkoutSteps
  }

  function validateContact() {
    const next: FieldErrors = {}
    if (!email.trim()) next.email = "Cal el correu."
    else if (!isEmail(email.trim())) next.email = "El correu no és vàlid."
    if (!name.trim()) next.name = "Cal el nom."
    if (!phone.trim()) next.phone = "Cal el telèfon."
    setFieldErrors(next)
    return Object.keys(next).length === 0
  }

  function validateDelivery() {
    if (fulfillment !== "shipping") {
      setFieldErrors({})
      return true
    }
    const next: FieldErrors = {}
    if (!shippingAddress.trim()) next.shippingAddress = "Cal l'adreça."
    if (!shippingCity.trim()) next.shippingCity = "Cal la població."
    if (!shippingPostalCode.trim())
      next.shippingPostalCode = "Cal el codi postal."
    setFieldErrors(next)
    return Object.keys(next).length === 0
  }

  function goNext(nextCart: CartView, current: Step) {
    setError("")
    if (current === "summary") {
      setSummaryDone(true)
      setStep("contact")
      return
    }
    if (current === "contact") {
      if (!validateContact()) return
      setStep(nextCart.hasPhysical ? "delivery" : "payment")
      return
    }
    if (current === "delivery") {
      if (!validateDelivery()) return
      setStep("payment")
    }
  }

  function goBack(nextCart: CartView, current: Step, mobile: boolean) {
    setError("")
    if (current === "payment") {
      setStep(nextCart.hasPhysical ? "delivery" : "contact")
      return
    }
    if (current === "delivery") {
      setStep("contact")
      return
    }
    if (current === "contact" && mobile) {
      setSummaryDone(false)
    }
  }

  async function applyGiftCard() {
    setApplyingGiftCard(true)
    setGiftCardError("")
    try {
      await syncCart({ giftCardCode })
    } catch (err) {
      setGiftCardError(
        err instanceof Error ? err.message : "No s'ha pogut aplicar el codi."
      )
    } finally {
      setApplyingGiftCard(false)
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!cart) return
    const current = !isDesktop && !summaryDone ? "summary" : step
    if (current !== "payment") {
      goNext(cart, current)
      return
    }
    setPending(true)
    setError("")
    try {
      await syncCart({
        fulfillment,
        gift,
        giftRecipientName,
        giftRecipientEmail,
        giftMessage,
        giftCardCode,
      })
      const response = await fetch("/api/commerce/checkout/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          paymentMethod,
          fulfillment,
          shippingName,
          shippingAddress,
          shippingCity,
          shippingPostalCode,
          gift,
          giftRecipientName,
          giftRecipientEmail,
          giftMessage,
        }),
      })
      const payload = (await response.json()) as {
        ok?: boolean
        error?: string
        redirectUrl?: string
      }
      if (!response.ok || !payload.ok || !payload.redirectUrl) {
        throw new Error(payload.error ?? "No s'ha pogut completar la comanda.")
      }
      window.location.href = payload.redirectUrl
    } catch (err) {
      setError(err instanceof Error ? err.message : "No s'ha pogut completar.")
    } finally {
      setPending(false)
    }
  }

  if (!cart || isDesktop === null) {
    return (
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-4">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
        </div>
        <Skeleton className="h-48 w-full" />
      </div>
    )
  }

  if (cart.items.length === 0) {
    return (
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyTitle>La cistella és buida</EmptyTitle>
          <EmptyDescription>
            Afegeix un tractament o un producte abans de finalitzar la compra.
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

  const canPayAtCenter =
    cart.hasBookable && !cart.hasPhysical && !cart.hasGiftCard
  const mobile = !isDesktop
  const currentStep: Step = mobile && !summaryDone ? "summary" : step
  const drawerOpen = mobile && cart.items.length > 0 && !drawerDismissed
  const steps = stepsFor(cart, mobile)
  const stepIndex = Math.max(0, steps.indexOf(currentStep))
  const payLabel =
    paymentMethod === "center"
      ? "Reservar i pagar al centre"
      : cart.totalCents === 0
        ? "Confirmar la comanda"
        : `Pagar ${formatCents(cart.totalCents)}`
  const continueLabel =
    currentStep === "payment"
      ? pending
        ? "Processant…"
        : payLabel
      : "Continuar"
  const showBack = currentStep !== steps[0]

  const summary = (
    <CheckoutSummary
      cart={cart}
      giftCardCode={giftCardCode}
      giftCardError={giftCardError}
      applyingGiftCard={applyingGiftCard}
      idPrefix={mobile ? "checkout-summary-mobile" : "checkout-summary"}
      onGiftCardCodeChange={setGiftCardCode}
      onApplyGiftCard={() => {
        void applyGiftCard()
      }}
    />
  )

  const stepFields = (
    <div key={currentStep} className="sanna-reveal">
      {currentStep === "summary" ? summary : null}

      {currentStep === "contact" ? (
        <FieldGroup>
          {mobile ? null : (
            <h2 className="font-sans text-xl font-medium">Contacte</h2>
          )}
          <Field data-invalid={fieldErrors.email ? true : undefined}>
            <FieldLabel htmlFor="email">Correu</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={fieldErrors.email ? true : undefined}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <FieldDescription>
              T&apos;enviarem la confirmació de la comanda.
            </FieldDescription>
            {fieldErrors.email ? (
              <FieldError>{fieldErrors.email}</FieldError>
            ) : null}
          </Field>
          <Field data-invalid={fieldErrors.name ? true : undefined}>
            <FieldLabel htmlFor="name">Nom</FieldLabel>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              aria-invalid={fieldErrors.name ? true : undefined}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            {fieldErrors.name ? (
              <FieldError>{fieldErrors.name}</FieldError>
            ) : null}
          </Field>
          <Field data-invalid={fieldErrors.phone ? true : undefined}>
            <FieldLabel htmlFor="phone">Telèfon</FieldLabel>
            <Input
              id="phone"
              name="phone"
              autoComplete="tel"
              aria-invalid={fieldErrors.phone ? true : undefined}
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
            <FieldDescription>
              El fem servir si cal contactar-te pel lliurament o la cita.
            </FieldDescription>
            {fieldErrors.phone ? (
              <FieldError>{fieldErrors.phone}</FieldError>
            ) : null}
          </Field>
        </FieldGroup>
      ) : null}

      {currentStep === "delivery" ? (
        <FieldSet>
          <FieldLegend>Com vols rebre-ho</FieldLegend>
          <RadioGroup
            name="fulfillment"
            value={fulfillment}
            onValueChange={(value) => {
              const next = value === "shipping" ? "shipping" : "pickup"
              setFulfillment(next)
              void syncCart({ fulfillment: next }).catch((err: unknown) => {
                setError(
                  err instanceof Error
                    ? err.message
                    : "No s'ha pogut actualitzar el lliurament."
                )
              })
            }}
          >
            <Field orientation="horizontal" className="rounded-xl border p-4">
              <RadioGroupItem value="pickup" id="fulfillment-pickup" />
              <FieldContent>
                <FieldLabel htmlFor="fulfillment-pickup">
                  Recollida al centre
                </FieldLabel>
                <FieldDescription>{site.address.full}</FieldDescription>
              </FieldContent>
              <FieldTitle>Gratuït</FieldTitle>
            </Field>
            <Field orientation="horizontal" className="rounded-xl border p-4">
              <RadioGroupItem value="shipping" id="fulfillment-shipping" />
              <FieldContent>
                <FieldLabel htmlFor="fulfillment-shipping">
                  Enviament
                </FieldLabel>
                <FieldDescription>
                  T&apos;ho enviem a l&apos;adreça que indiquis.
                </FieldDescription>
              </FieldContent>
              <FieldTitle>{formatCents(cart.shippingRateCents)}</FieldTitle>
            </Field>
          </RadioGroup>
          {fulfillment === "shipping" ? (
            <FieldGroup className="sanna-reveal">
              <Field>
                <FieldLabel htmlFor="shippingName">
                  Nom per a l&apos;enviament
                </FieldLabel>
                <Input
                  id="shippingName"
                  name="shippingName"
                  autoComplete="shipping name"
                  value={shippingName}
                  onChange={(event) => setShippingName(event.target.value)}
                />
              </Field>
              <Field
                data-invalid={fieldErrors.shippingAddress ? true : undefined}
              >
                <FieldLabel htmlFor="shippingAddress">Adreça</FieldLabel>
                <Input
                  id="shippingAddress"
                  name="shippingAddress"
                  autoComplete="shipping street-address"
                  aria-invalid={fieldErrors.shippingAddress ? true : undefined}
                  value={shippingAddress}
                  onChange={(event) => setShippingAddress(event.target.value)}
                />
                {fieldErrors.shippingAddress ? (
                  <FieldError>{fieldErrors.shippingAddress}</FieldError>
                ) : null}
              </Field>
              <Field data-invalid={fieldErrors.shippingCity ? true : undefined}>
                <FieldLabel htmlFor="shippingCity">Població</FieldLabel>
                <Input
                  id="shippingCity"
                  name="shippingCity"
                  autoComplete="shipping address-level2"
                  aria-invalid={fieldErrors.shippingCity ? true : undefined}
                  value={shippingCity}
                  onChange={(event) => setShippingCity(event.target.value)}
                />
                {fieldErrors.shippingCity ? (
                  <FieldError>{fieldErrors.shippingCity}</FieldError>
                ) : null}
              </Field>
              <Field
                data-invalid={fieldErrors.shippingPostalCode ? true : undefined}
              >
                <FieldLabel htmlFor="shippingPostalCode">
                  Codi postal
                </FieldLabel>
                <Input
                  id="shippingPostalCode"
                  name="shippingPostalCode"
                  inputMode="numeric"
                  autoComplete="shipping postal-code"
                  aria-invalid={
                    fieldErrors.shippingPostalCode ? true : undefined
                  }
                  value={shippingPostalCode}
                  onChange={(event) =>
                    setShippingPostalCode(event.target.value)
                  }
                />
                {fieldErrors.shippingPostalCode ? (
                  <FieldError>{fieldErrors.shippingPostalCode}</FieldError>
                ) : null}
              </Field>
            </FieldGroup>
          ) : null}
        </FieldSet>
      ) : null}

      {currentStep === "payment" ? (
        <div className="flex flex-col gap-6">
          <FieldSet>
            <FieldLegend>Pagament</FieldLegend>
            <RadioGroup
              name="paymentMethod"
              value={paymentMethod}
              onValueChange={(value) => setPaymentMethod(String(value))}
            >
              <Field orientation="horizontal" className="rounded-xl border p-4">
                <RadioGroupItem value="stripe" id="payment-stripe" />
                <FieldContent>
                  <FieldLabel htmlFor="payment-stripe">
                    Pagar en línia
                  </FieldLabel>
                  <FieldDescription>
                    El total és {formatCents(cart.totalCents)}.
                  </FieldDescription>
                </FieldContent>
              </Field>
              {canPayAtCenter ? (
                <Field
                  orientation="horizontal"
                  className="rounded-xl border p-4"
                >
                  <RadioGroupItem value="center" id="payment-center" />
                  <FieldContent>
                    <FieldLabel htmlFor="payment-center">
                      Reservar i pagar al centre
                    </FieldLabel>
                    <FieldDescription>
                      Pagues {formatCents(cart.totalCents)} a Palamós.
                    </FieldDescription>
                  </FieldContent>
                </Field>
              ) : null}
            </RadioGroup>
          </FieldSet>
          {giftOpen ? (
            <FieldSet className="sanna-reveal">
              <FieldLegend>Regal</FieldLegend>
              <Field orientation="horizontal">
                <Checkbox
                  id="gift"
                  name="gift"
                  checked={gift}
                  onCheckedChange={(checked) => setGift(checked === true)}
                />
                <FieldLabel htmlFor="gift">És un regal</FieldLabel>
              </Field>
              {gift ? (
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="giftRecipientName">
                      Nom de qui el rep
                    </FieldLabel>
                    <Input
                      id="giftRecipientName"
                      name="giftRecipientName"
                      value={giftRecipientName}
                      onChange={(event) =>
                        setGiftRecipientName(event.target.value)
                      }
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="giftRecipientEmail">
                      Correu de qui el rep
                    </FieldLabel>
                    <Input
                      id="giftRecipientEmail"
                      name="giftRecipientEmail"
                      type="email"
                      value={giftRecipientEmail}
                      onChange={(event) =>
                        setGiftRecipientEmail(event.target.value)
                      }
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="giftMessage">Missatge</FieldLabel>
                    <Textarea
                      id="giftMessage"
                      name="giftMessage"
                      value={giftMessage}
                      onChange={(event) => setGiftMessage(event.target.value)}
                    />
                  </Field>
                </FieldGroup>
              ) : null}
            </FieldSet>
          ) : (
            <Button
              type="button"
              variant="ghost"
              className="self-start"
              onClick={() => setGiftOpen(true)}
            >
              És un regal?
            </Button>
          )}
        </div>
      ) : null}
    </div>
  )

  const completedSteps = (
    <>
      {currentStep !== "contact" && currentStep !== "summary" ? (
        <Button
          type="button"
          variant="outline"
          className="h-auto w-full justify-between px-4 py-3 text-left font-normal"
          onClick={() => setStep("contact")}
        >
          <span>
            <span className="block text-sm text-muted-foreground">
              Contacte
            </span>
            <span className="block">
              {email} · {name}
            </span>
          </span>
          <span className="text-sm text-primary">Canviar</span>
        </Button>
      ) : null}
      {cart.hasPhysical && currentStep === "payment" ? (
        <Button
          type="button"
          variant="outline"
          className="h-auto w-full justify-between px-4 py-3 text-left font-normal"
          onClick={() => setStep("delivery")}
        >
          <span>
            <span className="block text-sm text-muted-foreground">
              Lliurament
            </span>
            <span className="block">
              {fulfillment === "shipping"
                ? `Enviament · ${formatCents(cart.shippingRateCents)}`
                : "Recollida al centre · Gratuït"}
            </span>
          </span>
          <span className="text-sm text-primary">Canviar</span>
        </Button>
      ) : null}
    </>
  )

  const actions = (
    <div className="flex flex-wrap gap-3">
      {showBack ? (
        <Button
          type="button"
          variant="outline"
          onClick={() => goBack(cart, currentStep, mobile)}
        >
          Enrere
        </Button>
      ) : null}
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? <Spinner data-icon="inline-start" /> : null}
        {continueLabel}
      </Button>
    </div>
  )

  if (mobile) {
    return (
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader className="flex-row items-center justify-between gap-3">
            <CardTitle className="font-sans text-lg">
              <h2 className="font-sans text-lg font-medium">La teva comanda</h2>
            </CardTitle>
            <p className="font-medium">{formatCents(cart.totalCents)}</p>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-4">
              {cart.items.map((item) => (
                <CheckoutLine key={item.id} item={item} />
              ))}
            </ul>
          </CardContent>
        </Card>
        <Button
          type="button"
          size="lg"
          className="w-full"
          onClick={() => setDrawerDismissed(false)}
        >
          Continuar la compra
        </Button>

        <Drawer
          open={drawerOpen}
          onOpenChange={(open) => setDrawerDismissed(!open)}
          showSwipeHandle
        >
          <DrawerContent className="[--drawer-content-max-height:calc(100dvh-1.5rem)] data-[swipe-axis=y]:max-h-[calc(100dvh-1.5rem)]">
            <form onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
              <DrawerHeader className="text-left">
                <DrawerTitle>{stepLabels[currentStep]}</DrawerTitle>
                <DrawerDescription>
                  Pas {stepIndex + 1} de {steps.length}.{" "}
                  {stepDescriptions[currentStep]}
                </DrawerDescription>
              </DrawerHeader>
              <ol className="flex flex-wrap items-center gap-2 px-4 pt-3 text-sm">
                {steps.map((item, index) => (
                  <li key={item} className="flex items-center gap-2">
                    {index > 0 ? (
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground"
                      >
                        /
                      </span>
                    ) : null}
                    <span
                      className={
                        index === stepIndex
                          ? "font-medium text-foreground"
                          : "text-muted-foreground"
                      }
                      aria-current={index === stepIndex ? "step" : undefined}
                    >
                      {stepLabels[item]}
                    </span>
                  </li>
                ))}
              </ol>
              <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4">
                {completedSteps}
                {stepFields}
                {error ? (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                ) : null}
              </div>
              <DrawerFooter className="border-t pt-4">{actions}</DrawerFooter>
            </form>
          </DrawerContent>
        </Drawer>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]"
    >
      <div className="flex flex-col gap-6">
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          {steps.map((item, index) => (
            <li key={item} className="flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden="true" className="text-muted-foreground">
                  /
                </span>
              ) : null}
              <span
                className={
                  index === stepIndex
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                }
                aria-current={index === stepIndex ? "step" : undefined}
              >
                {stepLabels[item]}
              </span>
            </li>
          ))}
        </ol>

        {completedSteps}
        {stepFields}

        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        ) : null}

        {actions}
      </div>

      <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
        <Card>
          <CardHeader>
            <CardTitle className="font-sans text-lg">
              <h2 className="font-sans text-lg font-medium">La teva comanda</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>{summary}</CardContent>
        </Card>
      </aside>
    </form>
  )
}
