"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingBagIcon } from "lucide-react"
import { ca } from "react-day-picker/locale"

import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/alert"
import { Badge } from "@/shared/ui/badge"
import { Button } from "@/shared/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/shared/ui/button-group"
import { Calendar } from "@/shared/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card"
import { Checkbox } from "@/shared/ui/checkbox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/shared/ui/drawer"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/ui/empty"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/shared/ui/field"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/shared/ui/navigation-menu"
import { RadioGroup, RadioGroupItem } from "@/shared/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select"
import { Separator } from "@/shared/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/ui/sheet"
import { Skeleton } from "@/shared/ui/skeleton"
import { Spinner } from "@/shared/ui/spinner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs"
import { Textarea } from "@/shared/ui/textarea"
import { Toggle } from "@/shared/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/toggle-group"

const selectItems = [
  { label: "Tria una opció", value: null },
  { label: "Benestar", value: "benestar" },
  { label: "Cosmètica", value: "cosmetica" },
]

export function AlertPreview() {
  return (
    <div className="flex flex-col gap-3">
      <Alert>
        <AlertTitle>Horari retingut</AlertTitle>
        <AlertDescription>
          Completa la reserva en uns minuts per no perdre la cita.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>No s&apos;ha pogut completar</AlertTitle>
        <AlertDescription>Revisa les dades i torna-ho a provar.</AlertDescription>
      </Alert>
    </div>
  )
}

export function BadgePreview() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Tot</Badge>
      <Badge variant="secondary">Confirmat</Badge>
      <Badge variant="outline">Cosmètica</Badge>
      <Badge variant="destructive">Sense estoc</Badge>
    </div>
  )
}

export function ButtonGroupPreview() {
  return (
    <ButtonGroup>
      <Button type="button" variant="outline" size="sm">
        −
      </Button>
      <ButtonGroupText>2</ButtonGroupText>
      <Button type="button" variant="outline" size="sm">
        +
      </Button>
    </ButtonGroup>
  )
}

export function CalendarPreview() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      locale={ca}
      className="rounded-lg border"
    />
  )
}

export function CardPreview() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Massatge relaxant</CardTitle>
        <CardDescription>60 minuts al centre de Palamós.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Una pausa per deixar anar tensions.</p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Reservar</Button>
      </CardFooter>
    </Card>
  )
}

export function CheckboxPreview() {
  return (
    <Field orientation="horizontal">
      <Checkbox id="branding-gift" defaultChecked />
      <FieldLabel htmlFor="branding-gift">És un regal</FieldLabel>
    </Field>
  )
}

export function DrawerPreview() {
  return (
    <Drawer showSwipeHandle>
      <DrawerTrigger render={<Button variant="outline" />}>
        Obrir el checkout
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="text-left">
          <DrawerTitle>Finalitzar la compra</DrawerTitle>
          <DrawerDescription>
            Al mòbil, el checkout avança per passos dins d&apos;aquest panell.
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-2 p-4 text-sm text-muted-foreground">
          <p>1. Resum</p>
          <p>2. Contacte</p>
          <p>3. Lliurament</p>
          <p>4. Pagament</p>
        </div>
        <DrawerFooter>
          <DrawerClose render={<Button variant="outline" />}>Tancar</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

export function EmptyPreview() {
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ShoppingBagIcon />
        </EmptyMedia>
        <EmptyTitle>La cistella és buida</EmptyTitle>
        <EmptyDescription>
          Afegeix un tractament o un producte per continuar.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Anar a la botiga</Button>
      </EmptyContent>
    </Empty>
  )
}

export function FieldPreview() {
  return (
    <FieldSet className="max-w-sm">
      <FieldLegend>Contacte</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="branding-name">Nom</FieldLabel>
          <Input id="branding-name" placeholder="El teu nom" />
          <FieldDescription>Apareixerà a la confirmació.</FieldDescription>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}

export function InputPreview() {
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <Input placeholder="Correu" type="email" />
      <Input placeholder="Desactivat" disabled />
    </div>
  )
}

export function LabelPreview() {
  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Label htmlFor="branding-phone">Telèfon</Label>
      <Input id="branding-phone" placeholder="972 00 00 00" />
    </div>
  )
}

export function NavigationMenuPreview() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Tractaments</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-64 gap-1">
              <li>
                <NavigationMenuLink
                  render={<Link href="/tractaments/benestar/" />}
                  closeOnClick
                >
                  Benestar
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink
                  render={<Link href="/tractaments/cosmetica/" />}
                  closeOnClick
                >
                  Cosmètica
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink
            render={<Link href="/contacta/" />}
            closeOnClick
            className={navigationMenuTriggerStyle()}
          >
            Contacte
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export function RadioGroupPreview() {
  return (
    <RadioGroup defaultValue="pickup" className="max-w-sm">
      <Field orientation="horizontal">
        <RadioGroupItem value="pickup" id="branding-pickup" />
        <FieldLabel htmlFor="branding-pickup">Recollida al centre</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <RadioGroupItem value="shipping" id="branding-shipping" />
        <FieldLabel htmlFor="branding-shipping">Enviament</FieldLabel>
      </Field>
    </RadioGroup>
  )
}

export function SelectPreview() {
  return (
    <Select items={selectItems} defaultValue={null}>
      <SelectTrigger className="w-56">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        <SelectGroup>
          {selectItems.map((item) => (
            <SelectItem key={String(item.value)} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export function SheetPreview() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Obrir el menú
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Menú</SheetTitle>
          <SheetDescription>
            Al mòbil, la navegació s&apos;obre en aquest panell lateral.
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col gap-2 px-4 text-sm">
          <p>Tractaments</p>
          <p>Botiga</p>
          <p>Contacte</p>
        </div>
        <SheetFooter>
          <SheetClose render={<Button variant="outline" />}>Tancar</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export function SeparatorPreview() {
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <p>Subtotal</p>
      <Separator />
      <p>Total</p>
    </div>
  )
}

export function SkeletonPreview() {
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-24 w-full" />
    </div>
  )
}

export function SpinnerPreview() {
  return (
    <Button disabled>
      <Spinner data-icon="inline-start" />
      Processant…
    </Button>
  )
}

export function TablePreview() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Comanda</TableHead>
          <TableHead>Estat</TableHead>
          <TableHead>Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>SN-1042</TableCell>
          <TableCell>Pagada</TableCell>
          <TableCell>65,00 €</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}

export function TabsPreview() {
  return (
    <Tabs defaultValue="cataleg">
      <TabsList>
        <TabsTrigger value="cataleg">Catàleg</TabsTrigger>
        <TabsTrigger value="comandes">Comandes</TabsTrigger>
      </TabsList>
      <TabsContent value="cataleg">Preus, estoc i publicació.</TabsContent>
      <TabsContent value="comandes">Estat de les comandes.</TabsContent>
    </Tabs>
  )
}

export function TextareaPreview() {
  return (
    <Textarea
      className="max-w-sm"
      placeholder="Missatge per a qui rep el regal"
    />
  )
}

export function TogglePreview() {
  return (
    <div className="flex gap-2">
      <Toggle variant="outline">Matí</Toggle>
      <Toggle variant="outline" defaultPressed>
        Tarda
      </Toggle>
    </div>
  )
}

export function ToggleGroupPreview() {
  return (
    <ToggleGroup defaultValue={["10:00"]} variant="outline" spacing={2}>
      <ToggleGroupItem value="10:00">10:00</ToggleGroupItem>
      <ToggleGroupItem value="10:15">10:15</ToggleGroupItem>
      <ToggleGroupItem value="10:30">10:30</ToggleGroupItem>
    </ToggleGroup>
  )
}
