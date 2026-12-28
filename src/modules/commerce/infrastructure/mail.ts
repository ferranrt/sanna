import nodemailer from "nodemailer"

import { site } from "@/modules/site/domain/site"

function requiredEnv(name: string) {
  const value = process.env[name]?.trim()
  return value ? value : null
}

export async function sendCommerceEmail(input: {
  to: string
  subject: string
  text: string
}) {
  const from =
    requiredEnv("CONTACT_EMAIL_FROM") ?? `Sanna Benestar <${site.email}>`

  try {
    if (requiredEnv("RESEND_API_KEY")) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${requiredEnv("RESEND_API_KEY")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [input.to],
          subject: input.subject,
          text: input.text,
        }),
      })
      if (!response.ok) {
        throw new Error(`Resend request failed with status ${response.status}`)
      }
      return true
    }

    const host = requiredEnv("SMTP_HOST")
    const user = requiredEnv("SMTP_USER")
    const pass = requiredEnv("SMTP_PASS")
    if (!host || !user || !pass) {
      return false
    }

    const port = Number(process.env.SMTP_PORT ?? "587")
    const transporter = nodemailer.createTransport({
      host,
      port: Number.isFinite(port) ? port : 587,
      secure: process.env.SMTP_SECURE === "true" || port === 465,
      auth: { user, pass },
    })
    await transporter.sendMail({
      from,
      to: input.to,
      subject: input.subject,
      text: input.text,
    })
    return true
  } catch (error) {
    console.error("Commerce email delivery failed", error)
    return false
  }
}
