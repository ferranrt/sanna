import type { ComponentType } from "react"

import {
  sharedUiCatalog,
  type SharedUiId,
} from "@/modules/branding/domain/shared-components"
import { AccordionPreview } from "@/modules/branding/ui/accordion-preview"
import { ButtonPreview } from "@/modules/branding/ui/button-preview"
import {
  AlertPreview,
  BadgePreview,
  ButtonGroupPreview,
  CalendarPreview,
  CardPreview,
  CheckboxPreview,
  DrawerPreview,
  EmptyPreview,
  FieldPreview,
  InputPreview,
  LabelPreview,
  NavigationMenuPreview,
  RadioGroupPreview,
  SelectPreview,
  SeparatorPreview,
  SheetPreview,
  SkeletonPreview,
  SpinnerPreview,
  TablePreview,
  TabsPreview,
  TextareaPreview,
  ToggleGroupPreview,
  TogglePreview,
} from "@/modules/branding/ui/shared-ui-previews"

const previews = {
  button: ButtonPreview,
  accordion: AccordionPreview,
  alert: AlertPreview,
  badge: BadgePreview,
  "button-group": ButtonGroupPreview,
  calendar: CalendarPreview,
  card: CardPreview,
  checkbox: CheckboxPreview,
  drawer: DrawerPreview,
  empty: EmptyPreview,
  field: FieldPreview,
  input: InputPreview,
  label: LabelPreview,
  "navigation-menu": NavigationMenuPreview,
  "radio-group": RadioGroupPreview,
  select: SelectPreview,
  separator: SeparatorPreview,
  sheet: SheetPreview,
  skeleton: SkeletonPreview,
  spinner: SpinnerPreview,
  table: TablePreview,
  tabs: TabsPreview,
  textarea: TextareaPreview,
  toggle: TogglePreview,
  "toggle-group": ToggleGroupPreview,
} satisfies Record<SharedUiId, ComponentType>

export function SharedComponents() {
  return (
    <div className="flex flex-col gap-8">
      {sharedUiCatalog.map((item) => {
        const Preview = previews[item.id]

        return (
          <article
            key={item.id}
            id={`component-${item.id}`}
            className="rounded-[1.6rem] border border-border bg-card p-6 md:p-8"
          >
            <p className="font-mono text-xs text-muted-foreground">
              src/shared/ui/{item.file}
            </p>
            <h3 className="mt-2 text-2xl">{item.name}</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {item.summary}
            </p>
            <div className="mt-6">
              <Preview />
            </div>
          </article>
        )
      })}
    </div>
  )
}
