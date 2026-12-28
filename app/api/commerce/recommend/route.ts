import { recommendProducts } from "@/modules/recommendations/application/recommend"
import type { RecommendationAnswers } from "@/modules/recommendations/domain/questionnaire"

export const runtime = "nodejs"

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RecommendationAnswers
    const result = await recommendProducts(body)
    return Response.json({ ok: true, ...result })
  } catch (error) {
    return Response.json(
      {
        ok: false,
        error: error instanceof Error ? error.message : "No s'ha pogut recomanar.",
      },
      { status: 400 }
    )
  }
}
