import Stripe from "stripe"

import type {
  CheckoutPaymentInput,
  PaymentPort,
} from "@/modules/commerce/infrastructure/payments/port"

function stripeClient() {
  const key = process.env.STRIPE_SECRET_KEY?.trim()
  if (!key) {
    return null
  }
  return new Stripe(key)
}

export function isStripeConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim())
}

export const stripePayments: PaymentPort = {
  async createCheckout(input: CheckoutPaymentInput) {
    const stripe = stripeClient()
    if (!stripe) {
      throw new Error("El pagament en línia encara no està configurat.")
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: input.email,
      success_url: input.successUrl,
      cancel_url: input.cancelUrl,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: input.amountCents,
            product_data: {
              name: `Comanda ${input.orderPublicId}`,
            },
          },
        },
      ],
      metadata: {
        orderPublicId: input.orderPublicId,
      },
    })

    if (!session.url) {
      throw new Error("No s'ha pogut obrir el pagament.")
    }

    return {
      provider: "stripe",
      providerRef: session.id,
      redirectUrl: session.url,
    }
  },

  async parseWebhook(payload: string, signature: string | null) {
    const stripe = stripeClient()
    const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim()
    if (!stripe || !secret || !signature) {
      return null
    }
    const event = stripe.webhooks.constructEvent(payload, signature, secret)
    if (event.type !== "checkout.session.completed") {
      return null
    }
    const session = event.data.object
    return {
      providerRef: session.id,
      paid: session.payment_status === "paid",
    }
  },
}
