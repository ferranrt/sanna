import {
  formatContactText,
  type ContactPayload,
} from "@/modules/contact/domain/contact"

type ChannelResult = {
  ok: boolean
  error?: string
}

function requiredEnv(name: string) {
  const value = process.env[name]?.trim()
  return value ? value : null
}

export function isTelegramConfigured() {
  return Boolean(
    requiredEnv("TELEGRAM_BOT_TOKEN") && requiredEnv("TELEGRAM_CHAT_ID")
  )
}

export async function sendContactTelegram(
  data: ContactPayload
): Promise<ChannelResult> {
  const token = requiredEnv("TELEGRAM_BOT_TOKEN")
  const chatId = requiredEnv("TELEGRAM_CHAT_ID")

  if (!token || !chatId) {
    return { ok: false, error: "telegram" }
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: formatContactText(data),
          disable_web_page_preview: true,
        }),
      }
    )

    const payload = (await response.json()) as { ok?: boolean }
    if (!response.ok || !payload.ok) {
      throw new Error(`Telegram request failed with status ${response.status}`)
    }

    return { ok: true }
  } catch (error) {
    console.error("Contact Telegram delivery failed", error)
    return { ok: false, error: "telegram" }
  }
}
