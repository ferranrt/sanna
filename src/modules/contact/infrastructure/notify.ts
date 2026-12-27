import type { ContactPayload } from "@/modules/contact/domain/contact"
import {
  isEmailConfigured,
  sendContactEmail,
} from "@/modules/contact/infrastructure/email"
import {
  isTelegramConfigured,
  sendContactTelegram,
} from "@/modules/contact/infrastructure/telegram"

export function getContactChannelStatus() {
  return {
    email: isEmailConfigured(),
    telegram: isTelegramConfigured(),
  }
}

export async function notifyContactChannels(data: ContactPayload) {
  const [email, telegram] = await Promise.all([
    sendContactEmail(data),
    sendContactTelegram(data),
  ])

  return { email, telegram }
}
