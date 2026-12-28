import { placeOrder, type CheckoutInput } from "@/modules/commerce/application/checkout"

export const runtime = "nodejs"

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutInput
    const result = await placeOrder(body)
    return Response.json({ ok: true, ...result })
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "No s'ha pogut completar la comanda.",
      },
      { status: 400 }
    )
  }
}
