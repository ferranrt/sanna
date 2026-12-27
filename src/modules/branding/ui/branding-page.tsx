import { brandIdentity } from "@/modules/branding/domain/foundations"
import { BrandPatterns } from "@/modules/branding/ui/brand-patterns"
import { BrandingSection } from "@/modules/branding/ui/branding-section"
import { ColorPalette } from "@/modules/branding/ui/color-palette"
import { ShapeAndLayout } from "@/modules/branding/ui/shape-and-layout"
import { SharedComponents } from "@/modules/branding/ui/shared-components"
import { TypographyScale } from "@/modules/branding/ui/typography-scale"

const sections = [
  { href: "#identitat", label: "Identitat" },
  { href: "#colors", label: "Colors" },
  { href: "#tipografia", label: "Tipografia" },
  { href: "#forma", label: "Forma" },
  { href: "#components", label: "Components" },
  { href: "#patrons", label: "Patrons" },
] as const

export function BrandingPage() {
  return (
    <>
      <header className="container-sanna py-12 md:py-16">
        <p className="text-xs tracking-[0.22em] text-primary uppercase">
          Directrius de marca
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl leading-tight text-balance md:text-5xl">
          La UI de Sanna, en un sol lloc
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Colors, tipografia, forma i components compartits. Cada peça nova de
          src/shared/ui s&apos;ha de mostrar en aquesta pàgina.
        </p>
        <nav
          aria-label="Seccions de marca"
          className="mt-8 flex flex-wrap gap-2"
        >
          {sections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground/80 transition-colors hover:border-primary hover:text-primary"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="container-sanna pb-8">
        <BrandingSection
          id="identitat"
          eyebrow="Identitat"
          title="Nom, veu i logotip tipogràfic"
          description="La marca es presenta amb el wordmark SANNA, en Cormorant Garamond i tracking ampli."
        >
          <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
            <article className="rounded-[1.6rem] bg-primary px-8 py-12 text-primary-foreground">
              <p className="font-heading text-5xl tracking-[0.18em] md:text-6xl">
                {brandIdentity.wordmark}
              </p>
              <p className="mt-3 text-xs tracking-[0.16em] text-primary-foreground/80 uppercase">
                {brandIdentity.tagline}
              </p>
            </article>
            <article className="flex flex-col justify-center gap-4 rounded-[1.6rem] border border-border bg-card p-8">
              <div>
                <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  Nom
                </p>
                <p className="mt-1 text-lg">{brandIdentity.name}</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  Nom legal
                </p>
                <p className="mt-1 text-lg">{brandIdentity.legalName}</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  Veu
                </p>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {brandIdentity.voice}
                </p>
              </div>
            </article>
          </div>
        </BrandingSection>

        <BrandingSection
          id="colors"
          eyebrow="Foundations"
          title="Colors"
          description="Els tokens viuen a app/globals.css. La interfície ha de fer servir aquests noms semàntics."
        >
          <ColorPalette />
        </BrandingSection>

        <BrandingSection
          id="tipografia"
          eyebrow="Foundations"
          title="Tipografia"
          description="Outfit porta el text. Cormorant Garamond porta els títols."
        >
          <TypographyScale />
        </BrandingSection>

        <BrandingSection
          id="forma"
          eyebrow="Foundations"
          title="Forma i espai"
          description="Els radis surten del token base 0.9rem. El contingut es llegeix dins de container-sanna."
        >
          <ShapeAndLayout />
        </BrandingSection>

        <BrandingSection
          id="components"
          eyebrow="UI compartida"
          title="Components comuns"
          description="Aquests components viuen a src/shared/ui i es poden fer servir des de qualsevol mòdul. Si n'afegeixes un de nou, afegeix-lo al catàleg i a aquesta pàgina."
        >
          <SharedComponents />
        </BrandingSection>
      </div>

      <div className="pb-16">
        <div className="container-sanna">
          <BrandingSection
            id="patrons"
            eyebrow="UI del lloc"
            title="Patrons de marca"
            description="Peces del mòdul site que defineixen el to visual de les pàgines públiques."
          >
            <div className="flex flex-col gap-3">
              <p className="font-mono text-xs text-muted-foreground">
                src/modules/site/ui/page-hero.tsx
              </p>
              <h3 className="text-2xl">PageHero</h3>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Capçalera de les pàgines interiors: eyebrow, títol, text i
                imatge.
              </p>
            </div>
          </BrandingSection>
        </div>
        <BrandPatterns />
      </div>
    </>
  )
}
