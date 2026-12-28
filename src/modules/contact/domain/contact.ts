export const contactInterests = [
  "Reservar un tractament",
  "Ritual o DuoRelax",
  "Assessorament de cosmètica",
  "Targeta regal",
  "Altres",
] as const

export type ContactInterest = (typeof contactInterests)[number]

export type ContactPayload = {
  name: string
  email: string
  phone: string
  interest: ContactInterest
  message: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^[+\d\s().-]{6,30}$/

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

export function parseContactPayload(
  input: unknown
):
  | { ok: true; data: ContactPayload; honeypot: boolean }
  | { ok: false; error: string } {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Les dades del formulari no són vàlides." }
  }

  const body = input as Record<string, unknown>
  const name = readString(body.name)
  const email = readString(body.email).toLowerCase()
  const phone = readString(body.phone)
  const interest = readString(body.interest)
  const message = readString(body.message)
  const honeypot = readString(body.website)
  const privacy = body.privacy === true || body.privacy === "on"

  if (honeypot) {
    return {
      ok: true,
      honeypot: true,
      data: {
        name: "bot",
        email: "bot@example.com",
        phone: "",
        interest: "Altres",
        message: "bot",
      },
    }
  }

  if (name.length < 2 || name.length > 80) {
    return { ok: false, error: "Indica un nom vàlid." }
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 120) {
    return { ok: false, error: "Indica un correu electrònic vàlid." }
  }

  if (phone && !PHONE_PATTERN.test(phone)) {
    return { ok: false, error: "Indica un telèfon vàlid." }
  }

  if (!contactInterests.includes(interest as ContactInterest)) {
    return { ok: false, error: "Tria una opció d'interès vàlida." }
  }

  if (message.length < 10 || message.length > 2000) {
    return {
      ok: false,
      error: "El missatge ha de tenir entre 10 i 2000 caràcters.",
    }
  }

  if (!privacy) {
    return {
      ok: false,
      error: "Cal acceptar la política de privacitat per enviar el formulari.",
    }
  }

  return {
    ok: true,
    honeypot: false,
    data: {
      name,
      email,
      phone,
      interest: interest as ContactInterest,
      message,
    },
  }
}

export function formatContactText(data: ContactPayload) {
  return [
    "Nova consulta des del web de Sanna Benestar",
    "",
    `Nom: ${data.name}`,
    `Correu: ${data.email}`,
    `Telèfon: ${data.phone || "No indicat"}`,
    `Interès: ${data.interest}`,
    "",
    "Missatge:",
    data.message,
  ].join("\n")
}

export function formatContactHtml(data: ContactPayload) {
  const escape = (value: string) =>
    value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")

  return `
    <h1>Nova consulta des del web de Sanna Benestar</h1>
    <p><strong>Nom:</strong> ${escape(data.name)}</p>
    <p><strong>Correu:</strong> ${escape(data.email)}</p>
    <p><strong>Telèfon:</strong> ${escape(data.phone || "No indicat")}</p>
    <p><strong>Interès:</strong> ${escape(data.interest)}</p>
    <p><strong>Missatge:</strong></p>
    <p>${escape(data.message).replaceAll("\n", "<br />")}</p>
  `
}
