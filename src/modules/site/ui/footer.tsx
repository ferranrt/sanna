import Link from "next/link"

import { site } from "@/modules/site/domain/site"

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-primary text-primary-foreground">
      <div className="container-sanna grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-heading text-3xl tracking-[0.18em]">SANNA</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/80">
            Centre de massatges, facials, rituals i cosmètica orgànica a
            Palamós. Reserva un tractament o compra productes per a casa.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium tracking-wide uppercase">
            Contacte
          </p>
          <address className="mt-3 space-y-2 text-sm text-primary-foreground/85 not-italic">
            <p>{site.address.full}</p>
            <p>
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p>
              <a href={site.instagram} target="_blank" rel="noreferrer">
                Instagram @sannabenestar
              </a>
            </p>
          </address>
        </div>
        <div>
          <p className="text-sm font-medium tracking-wide uppercase">Explora</p>
          <ul className="mt-3 space-y-2 text-sm text-primary-foreground/85">
            <li>
              <Link href="/tractaments/benestar/">Tractaments de benestar</Link>
            </li>
            <li>
              <Link href="/tractaments/cosmetica/">Cosmètica orgànica</Link>
            </li>
            <li>
              <Link href="/botiga/">Botiga</Link>
            </li>
            <li>
              <Link href="/regal/">Targetes regal</Link>
            </li>
            <li>
              <Link href="/recomanador/">Recomanador</Link>
            </li>
            <li>
              <Link href="/compte/">El meu compte</Link>
            </li>
            <li>
              <Link href="/tractaments/rituals-i-events/">
                Rituals i experiències
              </Link>
            </li>
            <li>
              <Link href="/blog/">Blog</Link>
            </li>
            <li>
              <Link href="/aviso-legal/">Avís legal</Link>
            </li>
            <li>
              <Link href="/politica-de-privacidad/">Privacitat</Link>
            </li>
            <li>
              <Link href="/politica-de-cookies/">Galetes</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-sanna py-4 text-xs text-primary-foreground/70">
          © {new Date().getFullYear()} {site.legalName}. Palamós, Costa Brava.
        </p>
      </div>
    </footer>
  )
}
