import type { Metadata } from "next"
import { notFound } from "next/navigation"

import Link from "next/link"

import { getOrderByPublicId } from "@/modules/commerce/application/checkout"
import { listOrderReviewInvites } from "@/modules/reviews/application/reviews"
import { formatCents } from "@/shared/domain/money"
import { Badge } from "@/shared/ui/badge"
import { Button } from "@/shared/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"
import { Separator } from "@/shared/ui/separator"

export const metadata: Metadata = {
  title: "Comanda",
  robots: { index: false, follow: false },
}

function orderStatusLabel(status: string) {
  if (status === "paid") return "Pagada"
  if (status === "pay_at_center") return "Pagar al centre"
  if (status === "pending_payment") return "Pendent de pagament"
  if (status === "fulfilled") return "Completada"
  if (status === "cancelled") return "Cancel·lada"
  return status
}

export default async function OrderPage({
  params,
}: {
  params: Promise<{ publicId: string }>
}) {
  const { publicId } = await params
  const order = await getOrderByPublicId(publicId)
  if (!order) {
    notFound()
  }
  const reviewInvites = await listOrderReviewInvites(publicId)

  return (
    <div className="container-sanna py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-4xl">Comanda {order.public_id}</CardTitle>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{orderStatusLabel(order.status)}</Badge>
            <span>Total: {formatCents(order.total_cents)}</span>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <ul className="flex flex-col gap-2">
            {order.items.map((item, index) => (
              <li key={`${item.name}-${index}`}>
                {item.name} × {item.quantity}
                {item.booking_starts_at ? (
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {new Intl.DateTimeFormat("ca-ES", {
                      timeZone: "Europe/Madrid",
                      dateStyle: "full",
                      timeStyle: "short",
                    }).format(item.booking_starts_at)}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
          {order.giftCards.length > 0 ? (
            <>
              <Separator />
              <h2 className="text-3xl">Targetes regal</h2>
              <ul className="flex flex-col gap-2">
                {order.giftCards.map((gift) => (
                  <li key={gift.code_last4}>
                    {gift.code_plain ?? `****${gift.code_last4}`} ·{" "}
                    {formatCents(gift.initial_cents)}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {reviewInvites.length > 0 ? (
            <>
              <Separator />
              <h2 className="text-3xl">Valoracions</h2>
              <ul className="flex flex-col gap-3">
                {reviewInvites.map((invite) => (
                  <li
                    key={invite.href}
                    className="flex flex-wrap items-center justify-between gap-3"
                  >
                    <span>{invite.productName}</span>
                    {invite.used ? (
                      <Badge variant="secondary">Ja valorat</Badge>
                    ) : (
                      <Button
                        render={<Link href={invite.href} />}
                        nativeButton={false}
                        variant="outline"
                      >
                        Valorar
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </CardContent>
      </Card>
    </div>
  )
}
