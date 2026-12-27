import type { Treatment } from "@/modules/site/domain/content"

export function TreatmentList({
  title,
  items,
}: {
  title: string
  items: Treatment[]
}) {
  return (
    <section className="mt-12">
      <h2 className="text-3xl">{title}</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <li
            key={item.name}
            className="rounded-[1.4rem] border border-border bg-card p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl">{item.name}</h3>
              <p className="shrink-0 text-sm font-medium text-primary">
                {item.price}
              </p>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {item.duration}
            </p>
            <p className="mt-3 leading-relaxed text-foreground/80">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
