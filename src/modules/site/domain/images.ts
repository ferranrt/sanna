export const siteImages = {
  home: {
    hero: "/images/hero-inici.jpg",
    space: "/images/espai.webp",
    wellness: "/images/benestar.jpeg",
    cosmetics: "/images/bellesa.webp",
    rituals: "/images/rituals.jpg",
    oleoserum: "/images/productes-oleoserum.webp",
  },
  treatments: {
    hero: "/images/espai.jpg",
    wellness: "/images/benestar.jpg",
    cosmetics: "/images/bellesa.webp",
    rituals: "/images/rituals.jpg",
  },
  wellness: {
    hero: "/images/benestar.jpeg",
    dolcaMare: "/images/dolca-mare.webp",
  },
  cosmetics: {
    hero: "/images/bellesa.webp",
    fallback: "/images/bellesa.jpg",
    groups: {
      neteja: "/images/productes-neteja.jpg",
      oleoserum: "/images/productes-oleoserum.webp",
      sensibilitat: "/images/productes-sensibles.jpg",
      emulsions: "/images/productes-emulsions.jpg",
      sol: "/images/productes-sol.jpg",
      cos: "/images/productes-cos.jpg",
    },
  },
  rituals: {
    hero: "/images/rituals.jpg",
    duoRelax: "/images/duo-relax.webp",
    facialWorkshop: "/images/taller-facial.jpg",
  },
  about: {
    hero: "/images/sanna-center-4.jpg",
    space: "/images/sanna-persones-3.webp",
  },
  contact: {
    hero: "/images/espai.webp",
  },
  branding: {
    hero: "/images/espai.webp",
  },
  seo: {
    openGraph: "/images/hero-inici.jpg",
    jsonLd: "/images/og.jpg",
  },
} as const

export function imageSlot(path: string) {
  return path.replace(/^\/images\//, "")
}
