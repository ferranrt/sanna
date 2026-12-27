import { parseContactPayload } from "@/modules/contact/domain/contact"
import {
  getContactChannelStatus,
  notifyContactChannels,
} from "@/modules/contact/infrastructure/notify"

export type SubmitContactResult =
  { ok: true } | { ok: false; status: 400 | 502 | 503; error: string }

export async function submitContact(
  input: unknown
): Promise<SubmitContactResult> {
  const parsed = parseContactPayload(input)
  if (!parsed.ok) {
    return { ok: false, status: 400, error: parsed.error }
  }

  if (parsed.honeypot) {
    return { ok: true }
  }

  const channels = getContactChannelStatus()
  if (!channels.email || !channels.telegram) {
    return {
      ok: false,
      status: 503,
      error:
        "El formulari encara no està configurat. Escriu-nos a info@sannabenestar.com o al 607 57 54 25.",
    }
  }

  const result = await notifyContactChannels(parsed.data)
  if (!result.email.ok && !result.telegram.ok) {
    return {
      ok: false,
      status: 502,
      error:
        "No s'ha pogut enviar el missatge. Torna-ho a provar o escriu-nos a info@sannabenestar.com.",
    }
  }

  if (!result.email.ok || !result.telegram.ok) {
    console.error("Contact form delivered only partially", {
      email: result.email.ok,
      telegram: result.telegram.ok,
    })
  }

  return { ok: true }
}
