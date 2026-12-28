import { cookies } from "next/headers"

import { randomToken, sha256 } from "@/shared/infrastructure/crypto"

export const CART_COOKIE = "sanna_cart"
export const CUSTOMER_COOKIE = "sanna_customer"
export const STAFF_COOKIE = "sanna_staff"

const week = 60 * 60 * 24 * 7
const month = 60 * 60 * 24 * 30

export async function readCookie(name: string) {
  const store = await cookies()
  return store.get(name)?.value ?? null
}

export async function writeCookie(
  name: string,
  value: string,
  maxAge: number
) {
  const store = await cookies()
  store.set(name, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  })
}

export async function clearCookie(name: string) {
  const store = await cookies()
  store.delete(name)
}

export async function getOrCreateCartToken() {
  const existing = await readCookie(CART_COOKIE)
  if (existing) {
    return existing
  }
  const token = randomToken()
  await writeCookie(CART_COOKIE, token, month)
  return token
}

export function hashToken(token: string) {
  return sha256(token)
}

export const sessionMaxAge = week
