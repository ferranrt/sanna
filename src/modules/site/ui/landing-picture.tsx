/* eslint-disable @next/next/no-img-element */
import { cn } from "@/shared/lib/utils"
import { cva, VariantProps } from "class-variance-authority"

const variants = cva("", {
  variants: {
    aspect: {
      hero: "min-h-[70vh] md:min-h-[78vh]",
      wide: "aspect-[21/9]",
      video: "aspect-[16/10]",
      square: "aspect-square",
      portrait: "aspect-[3/4]",
    },
  },
  defaultVariants: {
    aspect: "video",
  },
})
type ImagePlaceholderProps = {
  className?: string
  src: string
  alt: string
  aspect?: "hero" | "wide" | "video" | "square" | "portrait"
} & VariantProps<typeof variants>

export function LandingPicture({
  className,
  src,
  alt,
  aspect = "video",
}: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        "relative flex items-end overflow-hidden rounded-[1.6rem] border border-dashed border-primary/25 bg-[linear-gradient(145deg,#ead9c8_0%,#d7b8a6_48%,#c4a090_100%)]",
        variants({ aspect, className }),
        className
      )}
    >
      <img
        src={`${src}`}
        alt={alt}
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  )
}
