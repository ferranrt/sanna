import { brandLayout, brandRadii } from "@/modules/branding/domain/foundations"

export function ShapeAndLayout() {
  return (
    <div className="flex flex-col gap-8">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {brandRadii.map((radius) => (
          <li
            key={radius.token}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4"
          >
            <span
              className="size-16 shrink-0 border border-primary/30 bg-secondary"
              style={{ borderRadius: radius.value }}
            />
            <div>
              <p className="font-medium">{radius.label}</p>
              <p className="font-mono text-xs text-muted-foreground">
                radius-{radius.token}
              </p>
              <p className="text-sm text-muted-foreground">{radius.value}</p>
            </div>
          </li>
        ))}
      </ul>
      <article className="rounded-2xl border border-border bg-card p-6">
        <p className="text-xs tracking-[0.22em] text-primary uppercase">
          Contenidor
        </p>
        <p className="mt-3 font-heading text-3xl">{brandLayout.container}</p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          L&apos;amplada de lectura és {brandLayout.width}. El radi base del
          sistema és {brandLayout.radius}.
        </p>
        <div className="mt-6 rounded-xl bg-muted px-4 py-6">
          <div className="mx-auto h-3 w-full max-w-[1120px] rounded-full bg-primary/40" />
        </div>
      </article>
    </div>
  )
}
