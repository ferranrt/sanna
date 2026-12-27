import { brandType } from "@/modules/branding/domain/foundations"

export function TypographyScale() {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-border bg-card p-6">
          <p className="text-xs tracking-[0.22em] text-primary uppercase">
            {brandType.heading.role}
          </p>
          <p className="mt-4 font-heading text-4xl">{brandType.heading.name}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Pes 500, tracking -0.02em. Els títols h1–h4 fan servir aquesta
            família.
          </p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-6">
          <p className="text-xs tracking-[0.22em] text-primary uppercase">
            {brandType.sans.role}
          </p>
          <p className="mt-4 font-sans text-4xl">{brandType.sans.name}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            Cos, navegació, botons i textos de suport.
          </p>
        </article>
      </div>
      <ul className="flex flex-col gap-6">
        {brandType.samples.map((sample) => (
          <li
            key={sample.label}
            className="grid gap-2 border-b border-border pb-6 last:border-b-0 last:pb-0 md:grid-cols-[7rem_1fr]"
          >
            <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
              {sample.label}
            </p>
            <p className={sample.className}>{sample.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
