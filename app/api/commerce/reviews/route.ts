import { submitReview } from "@/modules/reviews/application/reviews"

export const runtime = "nodejs"

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      token?: string
      authorName?: string
      rating?: number
      body?: string
    }
    await submitReview({
      token: String(body.token ?? ""),
      authorName: String(body.authorName ?? ""),
      rating: Number(body.rating),
      body: String(body.body ?? ""),
    })
    return Response.json({ ok: true })
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "No s'ha pogut desar la valoració.",
      },
      { status: 400 }
    )
  }
}
