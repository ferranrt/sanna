import { submitContact } from "@/modules/contact/application/submit-contact"
import {
  clientIp,
  isRateLimited,
} from "@/modules/contact/infrastructure/rate-limit"

export const runtime = "nodejs"

export async function POST(request: Request) {
  if (isRateLimited(clientIp(request))) {
    return Response.json(
      {
        ok: false,
        error:
          "Has enviat massa missatges en poc temps. Torna-ho a provar d'aquí uns minuts.",
      },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { ok: false, error: "Les dades del formulari no són vàlides." },
      { status: 400 }
    )
  }

  const result = await submitContact(body)
  if (!result.ok) {
    return Response.json(
      { ok: false, error: result.error },
      { status: result.status }
    )
  }

  return Response.json({ ok: true })
}
