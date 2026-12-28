import {
  addCartItem,
  getCartView,
  updateCartDetails,
  updateCartItem,
} from "@/modules/commerce/infrastructure/cart-repo"

export const runtime = "nodejs"

export async function GET() {
  try {
    const cart = await getCartView()
    return Response.json({ ok: true, cart })
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "No s'ha pogut llegir la cistella.",
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      productId?: number
      quantity?: number
      bookingStartsAt?: string
    }
    const cart = await addCartItem({
      productId: Number(body.productId),
      quantity: body.quantity,
      bookingStartsAt: body.bookingStartsAt,
    })
    return Response.json({ ok: true, cart })
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "No s'ha pogut actualitzar la cistella.",
      },
      { status: 400 }
    )
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      itemId?: number
      quantity?: number
      fulfillment?: "pickup" | "shipping"
      gift?: boolean
      giftRecipientName?: string
      giftRecipientEmail?: string
      giftMessage?: string
      giftCardCode?: string
    }
    const cart =
      body.itemId != null
        ? await updateCartItem(Number(body.itemId), Number(body.quantity ?? 0))
        : await updateCartDetails(body)
    return Response.json({ ok: true, cart })
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "No s'ha pogut actualitzar la cistella.",
      },
      { status: 400 }
    )
  }
}
