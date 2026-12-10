import { useEffect, useRef, useState, type ReactNode } from 'react'
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, CircleUserRound, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { addDays, formatShortRange, type Trip } from '@/data/listing'
import { cn } from '@/lib/utils'

/**
 * Checkout trip fields: the same combined date field and guests field as the listing widget,
 * but live. One interaction each, no "Update" step: picking a check-out date or changing guests applies at once.
 */
export function DateRangeField({ trip, onChange }: { trip: Trip; onChange: (checkIn: string, checkOut: string) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen} trigger={
      <><CalendarDays className="size-4" aria-hidden />{formatShortRange(trip.checkIn, trip.checkOut)}, {trip.checkOut.slice(0, 4)}<span className="text-link ml-auto text-sm font-semibold">Change</span></>
    }>
      <RangeCalendar trip={trip} onPick={(a, b) => { onChange(a, b); setOpen(false) }} />
    </Popover>
  )
}

export function GuestsField({ guests, max, onChange }: { guests: number; max: number; onChange: (n: number) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <Popover open={open} onOpenChange={setOpen} trigger={
      <><CircleUserRound className="size-4" aria-hidden />Guests ({guests})<ChevronDown className="ml-auto size-4" aria-hidden /></>
    }>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold">Guests</p>
          <p className="text-muted-foreground text-xs">This home sleeps up to {max}</p>
        </div>
        <div className="flex items-center gap-3">
          <Button type="button" variant="outline" size="icon" aria-label="Fewer guests" disabled={guests <= 1} onClick={() => onChange(guests - 1)}>
            <Minus aria-hidden />
          </Button>
          <span className="w-6 text-center font-bold" aria-live="polite">{guests}</span>
          <Button type="button" variant="outline" size="icon" aria-label="More guests" disabled={guests >= max} onClick={() => onChange(guests + 1)}>
            <Plus aria-hidden />
          </Button>
        </div>
      </div>
      <div className="mt-3 flex justify-end">
        <Button type="button" variant="link" size="sm" onClick={() => setOpen(false)}>Done</Button>
      </div>
    </Popover>
  )
}

/** Field-styled trigger with a panel that opens directly below it. Closes on outside click or Escape. */
function Popover({ open, onOpenChange, trigger, children }: { open: boolean; onOpenChange: (o: boolean) => void; trigger: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onOpenChange(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onOpenChange(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey) }
  }, [open, onOpenChange])

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} onClick={() => onOpenChange(!open)}
        className={cn('border-input bg-background flex h-11 w-full cursor-pointer items-center gap-2 rounded-field border px-3 text-left text-sm', open && 'border-ring ring-ring/50 ring-[3px]')}>
        {trigger}
      </button>
      {open && (
        <div className="bg-card absolute inset-x-0 top-full z-30 mt-2 min-w-72 rounded-card border p-4 text-sm shadow-lg">
          {children}
        </div>
      )}
    </div>
  )
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const iso = (d: Date) => d.toISOString().slice(0, 10)

/** Two-click range picker: first click sets check-in, second (later) date sets check-out and closes. */
function RangeCalendar({ trip, onPick }: { trip: Trip; onPick: (checkIn: string, checkOut: string) => void }) {
  const [start, setStart] = useState<string | null>(null)
  const [month, setMonth] = useState(() => trip.checkIn.slice(0, 7)) // yyyy-mm
  const tomorrow = addDays(iso(new Date()), 1)

  const first = new Date(month + '-01T12:00:00Z')
  const daysInMonth = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate()
  const cells: (string | null)[] = [
    ...Array.from({ length: first.getUTCDay() }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`),
  ]
  const shift = (n: number) => {
    const d = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + n, 1, 12))
    setMonth(iso(d).slice(0, 7))
  }
  // Show the pending start alone, or the current trip as the selected range.
  const [a, b] = start ? [start, start] : [trip.checkIn, trip.checkOut]

  function pick(d: string) {
    if (start && d > start) { onPick(start, d); setStart(null) }
    else setStart(d)
  }

  return (
    <div>
      <p className="mb-2 font-semibold">{start ? 'Now pick your check-out date' : 'Pick your check-in date'}</p>
      <div className="mb-2 flex items-center justify-between">
        <Button type="button" variant="ghost" size="icon" aria-label="Previous month" onClick={() => shift(-1)}><ChevronLeft aria-hidden /></Button>
        <span className="font-heading font-bold">{first.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</span>
        <Button type="button" variant="ghost" size="icon" aria-label="Next month" onClick={() => shift(1)}><ChevronRight aria-hidden /></Button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((w, i) => <span key={i} className="text-muted-foreground py-1 text-xs font-semibold">{w}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={i} />
          const disabled = d < tomorrow
          const edge = d === a || d === b
          const inRange = d > a && d < b
          return (
            <button key={d} type="button" disabled={disabled} onClick={() => pick(d)}
              className={cn(
                'h-9 rounded-full text-sm',
                edge && 'bg-primary text-primary-foreground font-bold',
                inRange && 'bg-accent-teal rounded-none',
                !edge && !inRange && 'hover:bg-muted',
                disabled && 'text-muted-foreground/50 line-through',
              )}>
              {Number(d.slice(8))}
            </button>
          )
        })}
      </div>
      <p className="text-muted-foreground mt-3 text-xs">Fri and Sat nights cost more.</p>
    </div>
  )
}
