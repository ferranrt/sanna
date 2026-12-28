import { listCrossSells, listProducts } from "@/modules/catalog/infrastructure/catalog-repo"
import type { CatalogProduct } from "@/modules/catalog/domain/product"
import { effectivePriceCents } from "@/shared/domain/money"
import type { RecommendationAnswers } from "@/modules/recommendations/domain/questionnaire"

function matchesBudget(product: CatalogProduct, budget: string) {
  const price = effectivePriceCents(product.priceCents, product.salePriceCents)
  if (budget === "low") return price <= 4000
  if (budget === "mid") return price > 4000 && price <= 8000
  return price > 8000
}

function score(product: CatalogProduct, answers: RecommendationAnswers) {
  const metadata = product.metadata ?? {}
  const needs = Array.isArray(metadata.need) ? metadata.need.map(String) : []
  const skins = Array.isArray(metadata.skin) ? metadata.skin.map(String) : []
  const moments = Array.isArray(metadata.moment) ? metadata.moment.map(String) : []
  let value = 0
  if (needs.includes(answers.need)) value += 4
  if (skins.includes(answers.skin)) value += 2
  if (moments.includes(answers.moment)) value += 3
  if (answers.need === "regal" && product.type === "gift_card") value += 5
  if (answers.moment === "benestar" && product.type === "bookable") value += 3
  if (answers.moment === "diari" && product.type === "physical") value += 3
  if (answers.moment === "embaràs" && product.slug === "dolca-mare") value += 6
  if (matchesBudget(product, answers.budget)) value += 2
  return value
}

export async function recommendProducts(answers: RecommendationAnswers) {
  const products = await listProducts({ publishedOnly: true })
  const ranked = products
    .map((product) => ({ product, score: score(product, answers) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((item) => item.product)

  const primary = ranked[0]
  const crossSells = primary ? await listCrossSells(primary.id) : []
  return { products: ranked, crossSells }
}
