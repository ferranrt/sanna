import { parseContactPayload } from "@/lib/contact"
import {
  getContactChannelStatus,
  notifyContactChannels,
} from "@/lib/contact-notify"

export const runtime = "nodejs"

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5
const hits = new Map<string, number[]>()

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown"
  }
  return request.headers.get("x-real-ip") ?? "unknown"
}

function isRateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent)
    return true
  }
  recent.push(now)
  hits.set(ip, recent)
  return false
}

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

  const parsed = parseContactPayload(body)
  if (!parsed.ok) {
    return Response.json({ ok: false, error: parsed.error }, { status: 400 })
  }

  if (parsed.honeypot) {
    return Response.json({ ok: true })
  }

  const channels = getContactChannelStatus()
  if (!channels.email || !channels.telegram) {
    return Response.json(
      {
        ok: false,
        error:
          "El formulari encara no està configurat. Escriu-nos a info@sannabenestar.com o al 607 57 54 25.",
      },
      { status: 503 }
    )
  }

  const result = await notifyContactChannels(parsed.data)
  if (!result.email.ok && !result.telegram.ok) {
    return Response.json(
      {
        ok: false,
        error:
          "No s'ha pogut enviar el missatge. Torna-ho a provar o escriu-nos a info@sannabenestar.com.",
      },
      { status: 502 }
    )
  }

  if (!result.email.ok || !result.telegram.ok) {
    console.error("Contact form delivered only partially", {
      email: result.email.ok,
      telegram: result.telegram.ok,
    })
  }

  return Response.json({ ok: true })
}
