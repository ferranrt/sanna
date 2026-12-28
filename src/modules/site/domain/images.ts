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
    hero: "/images/espai.webp",
    wellness: "/images/benestar.jpeg",
    cosmetics: "/images/bellesa.webp",
    rituals: "/images/rituals.jpg",
    products: {
      "relaxant-profund": "/images/hero-inici.jpg",
      descarrega: "/images/stock/sanna-tractaments-3.jpg",
      "bio-drenant": "/images/bellesa.webp",
      "reflexologia-podal": "/images/sanna-center-4.jpg",
      "anticel-lulitic": "/images/duo-relax.webp",
      "dolca-mare": "/images/dolca-mare.webp",
      "essencies-del-mediterrani": "/images/taller-facial.jpg",
      "bio-contorn-d-ulls": "/images/benestar.jpeg",
      "facial-express": "/images/stock/sanna-tractaments-2.jpg",
      "bio-detox-bamboo": "/images/rituals.jpg",
      calma: "/images/duo-relax.webp",
      "viatge-a-l-india": "/images/rituals.jpg",
      "canyes-de-bamboo": "/images/stock/sanna-tractaments-3.jpg",
      magic: "/images/sanna-center-4.jpg",
      "gotes-essencials": "/images/bellesa.webp",
      "bio-exfoliacio": "/images/stock/sanna-tractaments-2.jpg",
      cura: "/images/hero-inici.jpg",
    },
  },
  wellness: {
    hero: "/images/benestar.jpeg",
    dolcaMare: "/images/dolca-mare.webp",
  },
  cosmetics: {
    hero: "/images/bellesa.webp",
    fallback: "/images/bellesa.webp",
    groups: {
      neteja: "/images/stock/sanna-products-2.jpg",
      oleoserum: "/images/productes-oleoserum.webp",
      sensibilitat: "/images/bellesa.webp",
      emulsions: "/images/stock/emulsions.webp",
      sol: "/images/stock/bio-fp6.webp",
      cos: "/images/stock/fito-emulsio.webp",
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
