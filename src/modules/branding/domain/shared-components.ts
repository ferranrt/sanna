export const sharedUiExcluded = ["theme-provider.tsx"] as const

export const sharedUiCatalog = [
  {
    id: "button",
    file: "button.tsx",
    name: "Button",
    summary:
      "Acció principal de la interfície. Fes servir les variants i mides existents abans d'afegir estils nous.",
  },
  {
    id: "accordion",
    file: "accordion.tsx",
    name: "Accordion",
    summary:
      "Llista de seccions plegables. A la portada mostra les preguntes freqüents i pot deixar-ne diverses d'obertes.",
  },
] as const

export type SharedUiId = (typeof sharedUiCatalog)[number]["id"]
