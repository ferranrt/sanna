import { googleReviews } from "@/modules/site/domain/reviews"
import { siteImages } from "@/modules/site/domain/images"
import { site } from "@/modules/site/domain/site"

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    image: `${site.url}${siteImages.seo.jsonLd}`,
    telephone: site.phoneTel,
    email: site.email,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.8486702,
      longitude: 3.1311997,
    },
    sameAs: [site.instagram, googleReviews.reviewsUrl],
    priceRange: "€€",
    hasMap: googleReviews.reviewsUrl,
    areaServed: [
      { "@type": "City", name: "Palamós" },
      { "@type": "AdministrativeArea", name: "Costa Brava" },
    ],
    knowsAbout: [
      "massatges",
      "tractaments facials",
      "rituals holístics",
      "cosmètica orgànica",
    ],
  }
}

export function faqJsonLd(
  faqs: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}
