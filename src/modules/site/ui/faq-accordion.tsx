import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/ui/accordion"
import { faqs } from "@/modules/site/domain/content"

export function FaqAccordion() {
  return (
    <Accordion multiple hiddenUntilFound className="mt-6 gap-4">
      {faqs.map((faq, index) => (
        <AccordionItem
          key={faq.question}
          value={`faq-${index}`}
          className="rounded-2xl border border-border bg-card px-5"
        >
          <AccordionTrigger className="font-sans text-base hover:no-underline">
            <span className="font-semibold">{faq.question}</span>
          </AccordionTrigger>
          <AccordionContent>
            <p className="text-base leading-relaxed text-muted-foreground">
              {faq.answer}
            </p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
