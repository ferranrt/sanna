import type { Metadata } from "next"

import { BrandingPage } from "@/modules/branding/ui/branding-page"

export const metadata: Metadata = {
  title: "Directrius de marca",
  description:
    "Colors, tipografia, foundations i components compartits de Sanna Benestar.",
  alternates: { canonical: "/branding/" },
  robots: {
    index: false,
    follow: false,
  },
}

export default function BrandingRoute() {
  return <BrandingPage />
}
