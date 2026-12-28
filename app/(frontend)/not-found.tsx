import Link from "next/link"

import { buttonVariants } from "@/shared/ui/button"
import { cn } from "@/shared/lib/utils"

export default function NotFound() {
  return (
    <section className="container-sanna py-24 text-center">
      <p className="text-xs tracking-[0.22em] text-primary uppercase">404</p>
      <h1 className="mt-3 text-4xl">Aquesta pàgina no existeix</h1>
      <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
        Potser l&apos;enllaç ha canviat. Torna a l&apos;inici de Sanna Benestar
        o consulta els tractaments del centre de Palamós.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className={cn(buttonVariants({ size: "lg" }))}>
          Tornar a l&apos;inici
        </Link>
        <Link
          href="/tractaments/"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
        >
          Veure tractaments
        </Link>
      </div>
    </section>
  )
}
