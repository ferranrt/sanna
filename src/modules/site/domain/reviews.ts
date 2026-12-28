export const googleReviews = {
  listingName: "Sanna",
  rating: 4.8,
  reviewCount: 83,
  reviewsUrl:
    "https://www.google.com/maps/place/Sanna/@41.8486702,3.1311997,17z/data=!4m8!3m7!1s0x12bbabb267e6839b:0xc0740d5255977de!8m2!3d41.8486702!4d3.1311997!9m1!1b1!16s%2Fg%2F11rj51cn99",
} as const

export function formatGoogleRating(rating: number) {
  return rating.toLocaleString("ca-ES", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
}
