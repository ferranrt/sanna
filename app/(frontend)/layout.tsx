import type { Metadata } from "next"
import { Cormorant_Garamond, Outfit, Merriweather } from "next/font/google"

import "../globals.css"

import { siteImages } from "@/modules/site/domain/images"
import { site } from "@/modules/site/domain/site"
import { Footer } from "@/modules/site/ui/footer"
import { Header } from "@/modules/site/ui/header"
import { JsonLd, localBusinessJsonLd } from "@/modules/site/ui/json-ld"
import { cn } from "@/shared/lib/utils"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
})

const cormorant = Merriweather({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sanna Benestar | Centre de bellesa orgànica a Palamós",
    template: "%s | Sanna Benestar",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "centre de bellesa Palamós",
    "massatges Palamós",
    "facials Palamós",
    "cosmètica orgànica Palamós",
    "benestar Costa Brava",
    "rituals holístics",
    "targeta regal massatge Palamós",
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
        url: siteImages.seo.openGraph,
        alt: "Entrada de Sanna Benestar a Palamós",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanna Benestar | Centre de bellesa orgànica a Palamós",
    description: site.description,
    images: [siteImages.seo.openGraph],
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
        <main id="contingut" className="bg-white">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
