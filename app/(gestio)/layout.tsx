import type { Metadata } from "next"
import { Cormorant_Garamond, Outfit } from "next/font/google"

import "../globals.css"
import { cn } from "@/shared/lib/utils"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  title: "Gestió Sanna",
  robots: { index: false, follow: false },
}

export default function GestioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ca" className={cn("antialiased", outfit.variable, cormorant.variable)}>
      <body className="min-h-svh bg-background font-sans text-foreground">
        <main className="container-sanna py-10">{children}</main>
      </body>
    </html>
  )
}
