export type CheckoutPaymentInput = {
  orderPublicId: string
  amountCents: number
  email: string
  successUrl: string
  cancelUrl: string
}

export type CheckoutPaymentResult = {
  provider: string
  providerRef: string
  redirectUrl: string
}

export type PaymentPort = {
  createCheckout(input: CheckoutPaymentInput): Promise<CheckoutPaymentResult>
  parseWebhook(payload: string, signature: string | null): Promise<{
    providerRef: string
    paid: boolean
  } | null>
}
