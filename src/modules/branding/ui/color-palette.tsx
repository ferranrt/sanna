import { brandColors } from "@/modules/branding/domain/foundations"
import { cn } from "@/shared/lib/utils"

export function ColorPalette() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {brandColors.map((color) => (
        <li
          key={color.token}
          className="overflow-hidden rounded-2xl border border-border bg-card"
        >
          <div
            className={cn(
              "flex h-28 items-end px-4 py-3",
              color.tone === "dark" ? "text-primary-foreground" : "text-foreground"
            )}
            style={{
              backgroundColor: color.cssVar
                ? `var(${color.cssVar})`
                : color.hex,
            }}
          >
            <span className="text-sm font-medium">{color.hex}</span>
          </div>
          <div className="flex flex-col gap-1 px-4 py-4">
            <p className="font-medium text-foreground">{color.name}</p>
            <p className="font-mono text-xs text-muted-foreground">
              {color.cssVar ?? color.token}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {color.usage}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
