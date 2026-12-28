import { markOrderPaidByProviderRef } from "@/modules/commerce/application/checkout"
import { stripePayments } from "@/modules/commerce/infrastructure/payments/stripe"

export const runtime = "nodejs"

export async function POST(request: Request) {
  const payload = await request.text()
  const signature = request.headers.get("stripe-signature")
  try {
    const event = await stripePayments.parseWebhook(payload, signature)
    if (event?.paid) {
      await markOrderPaidByProviderRef(event.providerRef)
    }
    return Response.json({ ok: true })
  } catch (error) {
    console.error("Stripe webhook failed", error)
    return Response.json({ ok: false }, { status: 400 })
  }
}
