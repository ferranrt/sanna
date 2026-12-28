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
  {
    id: "alert",
    file: "alert.tsx",
    name: "Alert",
    summary:
      "Avís contextual per a errors, confirmacions i notes del flux de compra o reserva.",
  },
  {
    id: "badge",
    file: "badge.tsx",
    name: "Badge",
    summary:
      "Etiqueta curta per a estats, estoc i filtres de categoria.",
  },
  {
    id: "button-group",
    file: "button-group.tsx",
    name: "Button Group",
    summary:
      "Agrupa botons relacionats, com els controls de quantitat de la cistella.",
  },
  {
    id: "calendar",
    file: "calendar.tsx",
    name: "Calendar",
    summary:
      "Selector de dates per a les reserves. Mostra el mes i deixa triar un dia disponible.",
  },
  {
    id: "card",
    file: "card.tsx",
    name: "Card",
    summary:
      "Superfície per a productes, resums de comanda i blocs del panell de gestió.",
  },
  {
    id: "checkbox",
    file: "checkbox.tsx",
    name: "Checkbox",
    summary:
      "Casella per a opcions booleanes, com marcar una compra com a regal.",
  },
  {
    id: "drawer",
    file: "drawer.tsx",
    name: "Drawer",
    summary:
      "Panell inferior per a fluxos mòbils, com el checkout per passos d'un producte.",
  },
  {
    id: "empty",
    file: "empty.tsx",
    name: "Empty",
    summary:
      "Estat buit per a cistella, llistats i valoracions sense contingut.",
  },
  {
    id: "field",
    file: "field.tsx",
    name: "Field",
    summary:
      "Composició de formularis: etiqueta, control, descripció i error.",
  },
  {
    id: "input",
    file: "input.tsx",
    name: "Input",
    summary:
      "Camp de text d'una línia per a dades de contacte, compte i gestió.",
  },
  {
    id: "label",
    file: "label.tsx",
    name: "Label",
    summary:
      "Etiqueta accessible associada a un control de formulari.",
  },
  {
    id: "navigation-menu",
    file: "navigation-menu.tsx",
    name: "Navigation Menu",
    summary:
      "Menú de navegació amb enllaços i desplegables per agrupar seccions del web.",
  },
  {
    id: "radio-group",
    file: "radio-group.tsx",
    name: "Radio Group",
    summary:
      "Tria única entre diverses opcions, com el lliurament o el pagament.",
  },
  {
    id: "select",
    file: "select.tsx",
    name: "Select",
    summary:
      "Desplegable per triar un valor d'una llista tancada.",
  },
  {
    id: "separator",
    file: "separator.tsx",
    name: "Separator",
    summary:
      "Línia divisòria entre blocs de contingut o totals.",
  },
  {
    id: "sheet",
    file: "sheet.tsx",
    name: "Sheet",
    summary:
      "Panell lateral per a navegació o detalls, com el menú mòbil del web.",
  },
  {
    id: "skeleton",
    file: "skeleton.tsx",
    name: "Skeleton",
    summary:
      "Marcador de càrrega mentre arriben la cistella, els horaris o el compte.",
  },
  {
    id: "spinner",
    file: "spinner.tsx",
    name: "Spinner",
    summary:
      "Indicador d'acció en curs dins d'un botó desactivat.",
  },
  {
    id: "table",
    file: "table.tsx",
    name: "Table",
    summary:
      "Taula per a comandes, cites i targetes regal del compte i de gestió.",
  },
  {
    id: "tabs",
    file: "tabs.tsx",
    name: "Tabs",
    summary:
      "Pestanyes per organitzar les seccions del panell de gestió.",
  },
  {
    id: "textarea",
    file: "textarea.tsx",
    name: "Textarea",
    summary:
      "Camp de text multilínia per a missatges de regal i valoracions.",
  },
  {
    id: "toggle",
    file: "toggle.tsx",
    name: "Toggle",
    summary:
      "Botó de dos estats. El grup de toggles el fa servir per triar hores i valoracions.",
  },
  {
    id: "toggle-group",
    file: "toggle-group.tsx",
    name: "Toggle Group",
    summary:
      "Conjunt de xips per triar una hora, una puntuació o un filtre curt.",
  },
] as const

export type SharedUiId = (typeof sharedUiCatalog)[number]["id"]
