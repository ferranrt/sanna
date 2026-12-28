export const site = {
  name: "Sanna Benestar",
  legalName: "SANNA Benestar i Bellesa Orgànica",
  tagline: "Benestar i bellesa orgànica a Palamós",
  url: "https://www.sannabenestar.com",
  locale: "ca_ES",
  language: "ca",
  description:
    "Sanna Benestar és un centre de massatges, facials, rituals i cosmètica orgànica a Palamós. Reserva un tractament, compra productes o regala una targeta. Carrer Josep Fàbrega i Pou, 32.",
  email: "info@sannabenestar.com",
  phoneDisplay: "607 57 54 25",
  phoneTel: "+34607575425",
  whatsapp: "https://wa.me/34607575425",
  instagram: "https://www.instagram.com/sannabenestar/",
  address: {
    street: "Carrer Josep Fàbrega i Pou, 32",
    postalCode: "17230",
    city: "Palamós",
    region: "Girona",
    country: "ES",
    full: "Carrer Josep Fàbrega i Pou, 32, 17230 Palamós, Girona",
  },
  mapsUrl:
    "https://www.openstreetmap.org/search?query=Carrer%20Josep%20F%C3%A0brega%20i%20Pou%2032%20Palam%C3%B3s",
  mapsEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=3.122%2C41.843%2C3.138%2C41.853&layer=mapnik&marker=41.848%2C3.130",
} as const

export const navItems = [
  { href: "/", label: "Inici" },
  { href: "/tractaments/", label: "Tractaments" },
  { href: "/tractaments/benestar/", label: "Benestar" },
  { href: "/tractaments/cosmetica/", label: "Cosmètica" },
  { href: "/tractaments/rituals-i-events/", label: "Rituals" },
  { href: "/sobre-nosaltres/", label: "Sanna" },
  { href: "/blog/", label: "Blog" },
  { href: "/contacta/", label: "Contacte" },
] as const

export const headerNav = {
  groups: [
    {
      label: "Tractaments",
      items: [
        {
          href: "/tractaments/",
          label: "Tots els tractaments",
          description: "Massatges, facials, cosmètica i rituals a Palamós.",
        },
        {
          href: "/tractaments/benestar/",
          label: "Benestar",
          description: "Massatges corporals, facials i massatge per a l'embaràs.",
        },
        {
          href: "/tractaments/cosmetica/",
          label: "Cosmètica",
          description: "Facials al centre i cosmètica natural per a casa.",
        },
        {
          href: "/tractaments/rituals-i-events/",
          label: "Rituals i experiències",
          description: "Rituals, cabina doble DuoRelax i tallers facials.",
        },
      ],
    },
    {
      label: "Botiga",
      items: [
        {
          href: "/botiga/",
          label: "Cosmètica natural",
          description: "Compra productes Sanna amb recollida o enviament.",
        },
        {
          href: "/regal/",
          label: "Targetes regal",
          description: "Regala un import per a tractaments o cosmètica.",
        },
        {
          href: "/recomanador/",
          label: "Recomanador",
          description: "Quatre preguntes per triar sessió, rutina o regal.",
        },
      ],
    },
    {
      label: "Sanna",
      items: [
        {
          href: "/sobre-nosaltres/",
          label: "Sobre nosaltres",
          description: "Qui som, com treballem i on és el centre.",
        },
        {
          href: "/blog/",
          label: "Blog",
          description: "Articles sobre massatges, rituals i cosmètica natural.",
        },
      ],
    },
  ],
  links: [{ href: "/contacta/", label: "Contacte" }],
} as const

export function whatsappLink(message: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export function absoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`
  return `${site.url}${normalized === "/" ? "/" : normalized}`
}
