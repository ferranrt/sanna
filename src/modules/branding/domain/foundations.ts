export const brandIdentity = {
  wordmark: "SANNA",
  name: "Sanna Benestar",
  legalName: "SANNA Benestar i Bellesa Orgànica",
  tagline: "Benestar i bellesa orgànica",
  voice:
    "Proper, serè i concret. Parlem de benestar, pell i rituals amb una mirada personalitzada, sense exagerar els resultats.",
} as const

export const brandColors = [
  {
    token: "background",
    name: "Fons",
    hex: "#f7f1ea",
    cssVar: "--background",
    usage: "Fons general del web",
    tone: "light",
  },
  {
    token: "foreground",
    name: "Text",
    hex: "#3a2f2b",
    cssVar: "--foreground",
    usage: "Text principal i títols",
    tone: "dark",
  },
  {
    token: "card",
    name: "Targeta",
    hex: "#fffaf6",
    cssVar: "--card",
    usage: "Superfícies elevades i blocs de contingut",
    tone: "light",
  },
  {
    token: "primary",
    name: "Primari",
    hex: "#7d665f",
    cssVar: "--primary",
    usage: "Marca, botons principals i peus de pàgina",
    tone: "dark",
  },
  {
    token: "primary-foreground",
    name: "Text sobre primari",
    hex: "#fbf7f3",
    cssVar: "--primary-foreground",
    usage: "Text i icones damunt del color primari",
    tone: "light",
  },
  {
    token: "secondary",
    name: "Secundari",
    hex: "#e1c7af",
    cssVar: "--secondary",
    usage: "Botons secundaris i accents càlids",
    tone: "light",
  },
  {
    token: "muted",
    name: "Suau",
    hex: "#efe4d8",
    cssVar: "--muted",
    usage: "Fons discrets i estats hover",
    tone: "light",
  },
  {
    token: "muted-foreground",
    name: "Text suau",
    hex: "#6d5b54",
    cssVar: "--muted-foreground",
    usage: "Text de suport i descripcions",
    tone: "dark",
  },
  {
    token: "accent",
    name: "Accent",
    hex: "#be9284",
    cssVar: "--accent",
    usage: "Detalls, anells de focus i cites",
    tone: "dark",
  },
  {
    token: "border",
    name: "Vora",
    hex: "#e4d5c8",
    cssVar: "--border",
    usage: "Línies, camps i separadors",
    tone: "light",
  },
  {
    token: "destructive",
    name: "Destructiu",
    hex: "oklch(0.577 0.245 27.325)",
    cssVar: "--destructive",
    usage: "Errors i accions irreversibles",
    tone: "dark",
  },
  {
    token: "whatsapp",
    name: "WhatsApp",
    hex: "#25d366",
    cssVar: null,
    usage: "Només la variant wa del botó de reserva",
    tone: "dark",
  },
] as const

export const brandType = {
  sans: {
    name: "Outfit",
    role: "Text i interfície",
    cssVar: "--font-sans",
  },
  heading: {
    name: "Cormorant Garamond",
    role: "Títols",
    cssVar: "--font-heading",
  },
  samples: [
    { label: "H1", className: "text-4xl leading-tight md:text-5xl", text: "Un oasi de calma a Palamós" },
    { label: "H2", className: "text-3xl md:text-4xl", text: "Cuidar de tu, i del planeta" },
    { label: "H3", className: "text-2xl", text: "Benestar corporal i facial" },
    { label: "Cos", className: "font-sans text-lg leading-relaxed text-muted-foreground", text: "Massatges, rituals holístics i cosmètica natural amb una mirada personalitzada." },
    { label: "Suport", className: "font-sans text-sm leading-relaxed text-muted-foreground", text: "Carrer Josep Fàbrega i Pou, 32, 17230 Palamós" },
    { label: "Eyebrow", className: "font-sans text-xs tracking-[0.22em] text-primary uppercase", text: "La nostra mirada" },
  ],
} as const

export const brandRadii = [
  { token: "sm", label: "Petit", value: "calc(0.9rem * 0.6)" },
  { token: "md", label: "Mitjà", value: "calc(0.9rem * 0.8)" },
  { token: "lg", label: "Base", value: "0.9rem" },
  { token: "xl", label: "Gran", value: "calc(0.9rem * 1.4)" },
  { token: "2xl", label: "Targeta", value: "calc(0.9rem * 1.8)" },
  { token: "3xl", label: "Bloc", value: "calc(0.9rem * 2.2)" },
] as const

export const brandLayout = {
  container: "container-sanna",
  width: "min(1120px, calc(100% - 2rem))",
  radius: "0.9rem",
} as const
