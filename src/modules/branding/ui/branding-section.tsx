import type { ReactNode } from "react"

export function BrandingSection({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-36 border-t border-border py-14">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl md:text-4xl">{title}</h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        {description}
      </p>
      <div className="mt-8">{children}</div>
    </section>
  )
}
