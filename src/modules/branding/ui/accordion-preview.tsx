"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/ui/accordion"

const items = [
  {
    value: "obertura",
    question: "Es pot obrir més d'una secció?",
    answer:
      "Sí. Amb la propietat multiple, diverses respostes poden quedar obertes alhora.",
  },
  {
    value: "estil",
    question: "Com es fa servir a la portada?",
    answer:
      "Les preguntes freqüents usen targetes amb vora, fons de targeta i text de suport.",
  },
  {
    value: "animacio",
    question: "L'obertura és animada?",
    answer:
      "Sí. El component compartit anima l'alçada amb el primitiu d'animate-ui.",
  },
] as const

export function AccordionPreview() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium">Una secció</p>
        <Accordion defaultValue={["obertura"]}>
          {items.slice(0, 2).map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">{item.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium">Ús a la portada</p>
        <Accordion multiple className="gap-4">
          {items.map((item) => (
            <AccordionItem
              key={item.value}
              value={item.value}
              className="rounded-2xl border border-border bg-background px-5"
            >
              <AccordionTrigger className="font-sans text-base hover:no-underline">
                <span className="font-semibold">{item.question}</span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )
}
