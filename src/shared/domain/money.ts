export function formatCents(cents: number) {
  return new Intl.NumberFormat("ca-ES", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100)
}

export function effectivePriceCents(
  priceCents: number,
  salePriceCents: number | null
) {
  if (salePriceCents != null && salePriceCents < priceCents) {
    return salePriceCents
  }
  return priceCents
}
