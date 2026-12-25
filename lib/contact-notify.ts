import nodemailer from "nodemailer"

import {
  formatContactHtml,
  formatContactText,
  type ContactPayload,
} from "@/lib/contact"
import { site } from "@/lib/site"

type ChannelResult = {
  ok: boolean
  error?: string
}

function requiredEnv(name: string) {
  const value = process.env[name]?.trim()
  return value ? value : null
}

export function getContactChannelStatus() {
  const hasTelegram = Boolean(
    requiredEnv("TELEGRAM_BOT_TOKEN") && requiredEnv("TELEGRAM_CHAT_ID")
  )
  const hasResend = Boolean(requiredEnv("RESEND_API_KEY"))
  const hasSmtp = Boolean(
    requiredEnv("SMTP_HOST") &&
    requiredEnv("SMTP_USER") &&
    requiredEnv("SMTP_PASS")
  )

  return {
    email: hasResend || hasSmtp,
    telegram: hasTelegram,
  }
}

async function sendWithResend(
  data: ContactPayload,
  text: string,
  html: string
) {
  const apiKey = requiredEnv("RESEND_API_KEY")
  if (!apiKey) {
    throw new Error("Resend is not configured")
  }

  const from =
    requiredEnv("CONTACT_EMAIL_FROM") ?? `Sanna Benestar <${site.email}>`
  const to = requiredEnv("CONTACT_EMAIL_TO") ?? site.email

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject: `Nova consulta web: ${data.interest} — ${data.name}`,
      text,
      html,
    }),
  })

  if (!response.ok) {
    throw new Error(`Resend request failed with status ${response.status}`)
  }
}

async function sendWithSmtp(data: ContactPayload, text: string, html: string) {
  const host = requiredEnv("SMTP_HOST")
  const user = requiredEnv("SMTP_USER")
  const pass = requiredEnv("SMTP_PASS")

  if (!host || !user || !pass) {
    throw new Error("SMTP is not configured")
  }

  const port = Number(process.env.SMTP_PORT ?? "587")
  const secure =
    process.env.SMTP_SECURE === "true" ||
    (Number.isFinite(port) && port === 465)
  const from = requiredEnv("CONTACT_EMAIL_FROM") ?? `Sanna Benestar <${user}>`
  const to = requiredEnv("CONTACT_EMAIL_TO") ?? site.email

  const transporter = nodemailer.createTransport({
    host,
    port: Number.isFinite(port) ? port : 587,
    secure,
    auth: { user, pass },
  })

  await transporter.sendMail({
    from,
    to,
    replyTo: data.email,
    subject: `Nova consulta web: ${data.interest} — ${data.name}`,
    text,
    html,
  })
}

export async function sendContactEmail(
  data: ContactPayload
): Promise<ChannelResult> {
  const text = formatContactText(data)
  const html = formatContactHtml(data)

  try {
    if (requiredEnv("RESEND_API_KEY")) {
      await sendWithResend(data, text, html)
    } else {
      await sendWithSmtp(data, text, html)
    }
    return { ok: true }
  } catch (error) {
    console.error("Contact email delivery failed", error)
    return { ok: false, error: "email" }
  }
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

export async function notifyContactChannels(data: ContactPayload) {
  const [email, telegram] = await Promise.all([
    sendContactEmail(data),
    sendContactTelegram(data),
  ])

  return { email, telegram }
}
