"use client"

import { AddToCartButton } from "@/modules/commerce/ui/add-to-cart-button"

export function ProductBuyPanel({
  productId,
  priceLabel,
  disabled = false,
}: {
  productId: number
  priceLabel: string
  disabled?: boolean
}) {
  return (
    <>
      <div className="hidden lg:block">
        <AddToCartButton productId={productId} disabled={disabled} />
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 p-3 backdrop-blur-md lg:hidden">
        <div className="container-sanna flex items-center gap-3">
          <p className="min-w-0 flex-1 text-base font-medium">{priceLabel}</p>
          <AddToCartButton
            productId={productId}
            disabled={disabled}
            className="w-44 shrink-0"
            label="Comprar"
            redirectTo="/checkout/"
          />
        </div>
      </div>
    </>
  )
}
