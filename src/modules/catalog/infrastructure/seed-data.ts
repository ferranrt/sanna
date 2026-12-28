import {
  bodyTreatments,
  faceTreatments,
  productGroups,
  rituals,
} from "@/modules/site/domain/content"
import { siteImages } from "@/modules/site/domain/images"
import { slugify } from "@/modules/blog/domain/slugify"

export type SeedCategory = {
  slug: string
  name: string
  kind: "treatment" | "product" | "gift" | "ritual"
  sortOrder: number
}

export type SeedProduct = {
  slug: string
  type: "physical" | "bookable" | "gift_card"
  name: string
  summary: string
  description: string
  extraInfo: string
  priceCents: number
  durationMinutes: number | null
  allowPayAtCenter: boolean
  pickupEnabled: boolean
  shippingEnabled: boolean
  stock: number | null
  imagePath: string
  imageAlt: string
  categorySlugs: string[]
  metadata: Record<string, unknown>
}

function parseDuration(value: string) {
  const match = value.match(/(\d+)/)
  return match ? Number(match[1]) : 60
}

function parsePrice(value: string) {
  const match = value.replace(",", ".").match(/(\d+(?:\.\d+)?)/)
  return match ? Math.round(Number(match[1]) * 100) : 0
}

function treatmentImage(name: string, fallback: string) {
  const slug = slugify(name)
  return (
    siteImages.treatments.products[
      slug as keyof typeof siteImages.treatments.products
    ] ?? fallback
  )
}

const cosmeticPrices: Record<string, number> = {
  "Sabes de bambú": 2400,
  "Llet virginal bambú": 2200,
  "Oli revitalitzant": 3800,
  "El bàlsam": 2600,
  "Micronitzat dermo-calmant": 2800,
  "Crema facial hidro nutrient": 3200,
  "Emulsió refermant": 3400,
  "Crema Complex color": 2900,
  "Crema bioactiva FP6": 2700,
  "Bio protector FP20": 2900,
  "Fito-emulsió corporal": 3100,
  "Bio emulsió reparadora": 2800,
}

const cosmeticMeta: Record<string, Record<string, unknown>> = {
  neteja: { need: ["neteja", "diari"], skin: ["mixta", "greixosa"], moment: ["diari"] },
  oleoserum: { need: ["hidratacio", "lluminositat"], skin: ["seca", "mixta"], moment: ["diari"] },
  sensibilitat: { need: ["calma", "sensibilitat"], skin: ["sensible"], moment: ["diari"] },
  emulsions: { need: ["hidratacio", "fermesa"], skin: ["seca", "mixta"], moment: ["diari"] },
  sol: { need: ["sol"], skin: ["mixta"], moment: ["estiu"] },
  cos: { need: ["cos", "circulacio"], skin: ["seca"], moment: ["diari"] },
}

export const seedCategories: SeedCategory[] = [
  { slug: "benestar-corporal", name: "Benestar corporal", kind: "treatment", sortOrder: 1 },
  { slug: "benestar-facial", name: "Benestar facial", kind: "treatment", sortOrder: 2 },
  { slug: "rituals", name: "Rituals", kind: "ritual", sortOrder: 3 },
  { slug: "neteja", name: "Neteja", kind: "product", sortOrder: 4 },
  { slug: "oleoserum", name: "Oleosèrum", kind: "product", sortOrder: 5 },
  { slug: "sensibilitat", name: "Pells sensibles", kind: "product", sortOrder: 6 },
  { slug: "emulsions", name: "Emulsions", kind: "product", sortOrder: 7 },
  { slug: "sol", name: "Sol", kind: "product", sortOrder: 8 },
  { slug: "cos", name: "Cura corporal", kind: "product", sortOrder: 9 },
  { slug: "regal", name: "Regal", kind: "gift", sortOrder: 10 },
]

function bookable(
  item: { name: string; duration: string; price: string; description: string },
  category: string,
  imagePath: string,
  metadata: Record<string, unknown>
): SeedProduct {
  return {
    slug: slugify(item.name),
    type: "bookable",
    name: item.name,
    summary: item.description,
    description: item.description,
    extraInfo: `${item.duration} · ${item.price}`,
    priceCents: parsePrice(item.price),
    durationMinutes: parseDuration(item.duration),
    allowPayAtCenter: true,
    pickupEnabled: false,
    shippingEnabled: false,
    stock: null,
    imagePath,
    imageAlt: item.name,
    categorySlugs: [category],
    metadata,
  }
}

export const seedProducts: SeedProduct[] = [
  ...bodyTreatments.map((item) =>
    bookable(
      item,
      "benestar-corporal",
      treatmentImage(item.name, siteImages.wellness.hero),
      {
        need: ["relax", "cos"],
        moment: item.name === "Dolça mare" ? ["embaràs"] : ["benestar"],
      }
    )
  ),
  ...faceTreatments.map((item) =>
    bookable(
      item,
      "benestar-facial",
      treatmentImage(item.name, siteImages.treatments.wellness),
      {
        need: ["facial", "lluminositat"],
        moment: ["benestar"],
      }
    )
  ),
  ...rituals.map((item) =>
    bookable(item, "rituals", treatmentImage(item.name, siteImages.rituals.hero), {
      need: ["ritual", "relax"],
      moment: ["benestar"],
    })
  ),
  ...productGroups.flatMap((group) =>
    group.products.map((product) => ({
      slug: slugify(product.name),
      type: "physical" as const,
      name: product.name,
      summary: product.points[0] ?? group.intro,
      description: product.points.join(" "),
      extraInfo: group.intro,
      priceCents: cosmeticPrices[product.name] ?? 2800,
      durationMinutes: null,
      allowPayAtCenter: false,
      pickupEnabled: true,
      shippingEnabled: true,
      stock: 12,
      imagePath:
        siteImages.cosmetics.groups[
          group.id as keyof typeof siteImages.cosmetics.groups
        ] ?? siteImages.cosmetics.fallback,
      imageAlt: product.name,
      categorySlugs: [group.id],
      metadata: cosmeticMeta[group.id] ?? {},
    }))
  ),
  ...[5000, 7500, 10000, 15000].map((amount) => ({
    slug: `targeta-regal-${amount / 100}`,
    type: "gift_card" as const,
    name: `Targeta regal ${amount / 100} €`,
    summary: "Import per regalar un tractament o cosmètica Sanna.",
    description:
      "La targeta s'envia per correu electrònic amb un codi. Es pot canviar més endavant a la botiga o en una reserva.",
    extraInfo: "Codi digital, sense caducitat a la primera entrega.",
    priceCents: amount,
    durationMinutes: null,
    allowPayAtCenter: false,
    pickupEnabled: false,
    shippingEnabled: false,
    stock: null,
    imagePath: "/images/stock/sanna-gift-1.jpg",
    imageAlt: `Targeta regal ${amount / 100} €`,
    categorySlugs: ["regal"],
    metadata: { need: ["regal"], moment: ["regal"] },
  })),
]
