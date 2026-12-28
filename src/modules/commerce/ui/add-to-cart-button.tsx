"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { cn } from "@/shared/lib/utils"
import { Alert, AlertDescription } from "@/shared/ui/alert"
import { Button } from "@/shared/ui/button"
import { Spinner } from "@/shared/ui/spinner"

export function AddToCartButton({
  productId,
  bookingStartsAt,
  label = "Afegir a la cistella",
  disabled = false,
  className,
  redirectTo = "/cistella/",
}: {
  productId: number
  bookingStartsAt?: string
  label?: string
  disabled?: boolean
  className?: string
  redirectTo?: string
}) {
  const router = useRouter()
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  async function onClick() {
    setPending(true)
    setError("")
    try {
      const response = await fetch("/api/commerce/cart/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, bookingStartsAt, quantity: 1 }),
      })
      const payload = (await response.json()) as { ok?: boolean; error?: string }
      if (!response.ok || !payload.ok) {
        throw new Error(payload.error ?? "No s'ha pogut afegir.")
      }
      router.push(redirectTo)
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : "No s'ha pogut afegir.")
    } finally {
      setPending(false)
    }
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Button
        type="button"
        size="lg"
        className="w-full"
        onClick={onClick}
        disabled={pending || disabled}
      >
        {pending ? <Spinner data-icon="inline-start" /> : null}
        {pending ? "Afegint…" : label}
      </Button>
      {error ? (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
    </div>
  )
}
