import type { Metadata } from "next"
import { Cormorant_Garamond, Outfit } from "next/font/google"

import "../globals.css"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { JsonLd, localBusinessJsonLd } from "@/components/site/json-ld"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sanna Benestar | Centre de bellesa orgànica a Palamós",
    template: "%s | Sanna Benestar Palamós",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "centre de bellesa Palamós",
    "massatges Palamós",
    "cosmètica orgànica",
    "benestar Costa Brava",
    "rituals holístics",
    "Sanna Benestar",
  ],
  authors: [{ name: site.legalName }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: "Sanna Benestar | Centre de bellesa orgànica a Palamós",
    description: site.description,
    images: [
      {
        url: "/images/hero-inici.jpg",
        alt: "Entrada de Sanna Benestar a Palamós",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanna Benestar | Centre de bellesa orgànica a Palamós",
    description: site.description,
    images: ["/images/hero-inici.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ca"
      className={cn("antialiased", outfit.variable, cormorant.variable)}
    >
      <body className="min-h-svh font-sans">
        <JsonLd data={localBusinessJsonLd()} />
        <Header />
        <main id="contingut">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
