import type { Metadata } from "next"

import { RecommenderForm } from "@/modules/recommendations/ui/recommender-form"

export const metadata: Metadata = {
  title: "Recomanador de tractaments i cosmètica",
  description:
    "Recomanador de Sanna Benestar: respon quatre preguntes sobre el que necessites, la pell, el moment i el pressupost, i et proposem tractaments o productes del catàleg.",
  alternates: { canonical: "/recomanador/" },
}

export default function RecommenderPage() {
  return (
    <div className="container-sanna py-12">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">
        Recomanador
      </p>
      <h1 className="mt-3 text-4xl">
        Quin tractament o producte de Sanna necessites?
      </h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Respon quatre preguntes: què necessites, com és la pell, en quin moment
        ets i quin pressupost tens. Et proposem opcions del catàleg de Sanna,
        com un massatge, un facial, cosmètica o una targeta regal.
      </p>
      <div className="mt-8">
        <RecommenderForm />
      </div>
    </div>
  )
}
