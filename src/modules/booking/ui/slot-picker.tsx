"use client"

import { useEffect, useMemo, useState } from "react"
import { ca } from "react-day-picker/locale"

import { AddToCartButton } from "@/modules/commerce/ui/add-to-cart-button"
import { Calendar } from "@/shared/ui/calendar"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/shared/ui/empty"
import { Skeleton } from "@/shared/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/shared/ui/toggle-group"

const bookingTimeZone = "Europe/Madrid"

type Slot = { startsAt: string; label: string }
type Period = "mati" | "migdia" | "tarda"

const periods: { id: Period; label: string }[] = [
  { id: "mati", label: "Matí" },
  { id: "migdia", label: "Migdia" },
  { id: "tarda", label: "Tarda" },
]

function formatDay(date: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: bookingTimeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date)
}

function parseDay(day: string) {
  return new Date(`${day}T12:00:00`)
}

function slotHour(startsAt: string) {
  return Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: bookingTimeZone,
      hour: "2-digit",
      hourCycle: "h23",
    }).format(new Date(startsAt))
  )
}

function periodOf(startsAt: string): Period {
  const hour = slotHour(startsAt)
  if (hour < 13) return "mati"
  if (hour < 16) return "migdia"
  return "tarda"
}

function formatChosenDay(day: string) {
  return new Intl.DateTimeFormat("ca-ES", {
    timeZone: bookingTimeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(parseDay(day))
}

export function SlotPicker({
  slug,
  productId,
  days,
}: {
  slug: string
  productId: number
  days: string[]
}) {
  const availableDays = useMemo(() => new Set(days), [days])
  const [day, setDay] = useState("")
  const [slots, setSlots] = useState<Slot[]>([])
  const [period, setPeriod] = useState<Period | "">("")
  const [selected, setSelected] = useState("")
  const [loadedDay, setLoadedDay] = useState("")
  const loading = Boolean(day) && loadedDay !== day

  const selectedDate = day ? parseDay(day) : undefined
  const startMonth = days[0] ? parseDay(days[0]) : undefined
  const endMonth = days.at(-1) ? parseDay(days.at(-1)!) : undefined
  const selectedSlot = slots.find((slot) => slot.startsAt === selected)

  const openPeriods = useMemo(() => {
    return periods
      .map((item) => ({
        ...item,
        count: slots.filter((slot) => periodOf(slot.startsAt) === item.id)
          .length,
      }))
      .filter((item) => item.count > 0)
  }, [slots])

  const visibleSlots = period
    ? slots.filter((slot) => periodOf(slot.startsAt) === period)
    : []

  useEffect(() => {
    if (!day) return
    let cancelled = false
    void fetch(
      `/api/commerce/slots/?slug=${encodeURIComponent(slug)}&day=${day}`
    )
      .then((response) => response.json())
      .then((payload: { slots?: Slot[] }) => {
        if (cancelled) return
        const next = payload.slots ?? []
        const nextPeriods = periods.filter((item) =>
          next.some((slot) => periodOf(slot.startsAt) === item.id)
        )
        setSlots(next)
        setPeriod(nextPeriods.length === 1 ? nextPeriods[0].id : "")
        setSelected("")
        setLoadedDay(day)
      })
    return () => {
      cancelled = true
    }
  }, [day, slug])

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(18rem,max-content)_1fr]">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium">1. Tria el dia</p>
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => {
            if (!date) return
            setDay(formatDay(date))
          }}
          locale={ca}
          timeZone={bookingTimeZone}
          startMonth={startMonth}
          endMonth={endMonth}
          disabled={(date) => !availableDays.has(formatDay(date))}
          className="rounded-lg border"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-5">
        {!day ? (
          <p className="text-muted-foreground">
            Tria un dia al calendari per veure els moments lliures.
          </p>
        ) : loading ? (
          <div className="flex flex-col gap-3">
            <Skeleton className="h-5 w-40" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-24" />
            </div>
          </div>
        ) : slots.length === 0 ? (
          <Empty className="border border-dashed">
            <EmptyHeader>
              <EmptyTitle>Sense hores lliures</EmptyTitle>
              <EmptyDescription>
                Aquest dia no té hores lliures. Tria una altra data.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <>
            {openPeriods.length > 1 ? (
              <div className="sanna-reveal flex flex-col gap-3">
                <p className="text-sm font-medium">2. Tria el moment</p>
                <ToggleGroup
                  value={period ? [period] : []}
                  onValueChange={(value) => {
                    const next = (value[0] as Period | undefined) ?? ""
                    setPeriod(next)
                    setSelected("")
                  }}
                  variant="outline"
                  spacing={2}
                  className="flex-wrap"
                >
                  {openPeriods.map((item) => (
                    <ToggleGroupItem
                      key={item.id}
                      value={item.id}
                      size="lg"
                      className="flex h-auto flex-col items-start p-4"
                    >
                      <span>{item.label}</span>
                      <span className="text-muted-foreground">
                        {" "}
                        {item.count} hores lliures
                      </span>
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
            ) : null}
            {period ? (
              <div className="sanna-reveal flex flex-col gap-3">
                <p className="text-sm font-medium">
                  {openPeriods.length > 1 ? "3. Tria l'hora" : "2. Tria l'hora"}
                </p>
                <ToggleGroup
                  value={selected ? [selected] : []}
                  onValueChange={(value) => setSelected(value[0] ?? "")}
                  variant="outline"
                  spacing={2}
                  className="flex-wrap"
                >
                  {visibleSlots.map((slot) => (
                    <ToggleGroupItem
                      key={slot.startsAt}
                      value={slot.startsAt}
                      size="lg"
                      className="min-h-10 min-w-16 tabular-nums"
                    >
                      {slot.label}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </div>
            ) : null}
          </>
        )}
        {selectedSlot ? (
          <div className="sanna-reveal flex flex-col gap-3">
            <p className="text-sm">
              {formatChosenDay(day)} · {selectedSlot.label}
            </p>
            <AddToCartButton
              productId={productId}
              bookingStartsAt={selected}
              label="Reservar aquest horari"
            />
          </div>
        ) : null}
      </div>
    </div>
  )
}
