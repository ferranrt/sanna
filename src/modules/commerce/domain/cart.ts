export type CartItem = {
  id: number
  productId: number
  slug: string
  name: string
  type: "physical" | "bookable" | "gift_card"
  quantity: number
  unitPriceCents: number
  bookingStartsAt: string | null
  durationMinutes: number | null
  imagePath: string | null
}

export type CartView = {
  id: number
  items: CartItem[]
  fulfillment: "pickup" | "shipping" | null
  gift: boolean
  giftRecipientName: string
  giftRecipientEmail: string
  giftMessage: string
  giftCardLast4: string | null
  subtotalCents: number
  shippingCents: number
  shippingRateCents: number
  discountCents: number
  totalCents: number
  hasPhysical: boolean
  hasBookable: boolean
  hasGiftCard: boolean
}
