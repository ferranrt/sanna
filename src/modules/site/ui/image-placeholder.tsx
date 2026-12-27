import { ImageIcon } from "lucide-react"

import { cn } from "@/shared/lib/utils"

type ImagePlaceholderProps = {
  label: string
  slot: string
  className?: string
  aspect?: "hero" | "wide" | "video" | "square" | "portrait"
}

const aspects = {
  hero: "min-h-[70vh] md:min-h-[78vh]",
  wide: "aspect-[21/9]",
  video: "aspect-[16/10]",
  square: "aspect-square",
  portrait: "aspect-[3/4]",
}

export function ImagePlaceholder({
  label,
  slot,
  className,
  aspect = "video",
}: ImagePlaceholderProps) {
  return (
    <div
      data-image-slot={slot}
      className={cn(
        "relative flex items-end overflow-hidden rounded-[1.6rem] border border-dashed border-primary/25 bg-[linear-gradient(145deg,#ead9c8_0%,#d7b8a6_48%,#c4a090_100%)]",
        aspects[aspect],
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.35),transparent_42%)]" />
      <div className="relative z-10 m-4 flex max-w-sm items-start gap-3 rounded-2xl bg-background/80 px-4 py-3 text-sm text-foreground/80 backdrop-blur-sm">
        <ImageIcon className="mt-0.5 size-4 shrink-0 text-primary" />
        <div>
          <p className="font-medium text-foreground">Espai per a imatge</p>
          <p>{label}</p>
          <p className="mt-1 font-mono text-[11px] text-muted-foreground">
            public/images/{slot}
          </p>
        </div>
      </div>
    </div>
  )
}
