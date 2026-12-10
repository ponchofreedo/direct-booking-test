import { useState } from 'react'
import { ChevronDown, Info, PartyPopper } from 'lucide-react'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { DateRangeField, GuestsField } from '@/components/checkout/TripFields'
import PriceBreakdown from '@/components/PriceBreakdown'
import Stars from '@/components/Stars'
import { getDetails } from '@/data/details'
import { formatDate, formatMoney, quote, type Listing, type Quote, type Trip } from '@/data/listing'
import { cn } from '@/lib/utils'

/**
 * Trip summary used on checkout and confirmation. Same total, same fee disclosure as the listing widget,
 * so the number the guest committed to never changes without them seeing it.
 * Pass `onChangeTrip` (checkout) to show live date and guest fields, the same pattern as the listing widget.
 * Changes apply at once; a date change that moves the price gets an inline message right below.
 */
export default function TripSummary({ listing, q, onChangeTrip, splitPayment = false, affirm = false, defaultOpen = false, className }: {
  listing: Listing; q: Quote; onChangeTrip?: (t: Trip) => void; splitPayment?: boolean; affirm?: boolean; defaultOpen?: boolean; className?: string
}) {
  const d = getDetails(listing)
  const { trip } = q
  const [notice, setNotice] = useState<Notice | null>(null)

  /** Apply new dates at once, and explain any price change in plain words right below the fields. */
  function changeDates(checkIn: string, checkOut: string) {
    if (!onChangeTrip) return
    const next = quote(listing, { ...trip, checkIn, checkOut })
    setNotice({ perNight: Math.round(next.nightlyRate - q.nightlyRate), total: next.total, nights: next.nights })
    onChangeTrip(next.trip)
  }

  return (
    <div className={cn('bg-card rounded-card border border-hairline shadow-lg', className)}>
      <div className="flex gap-4 p-5">
        <img src={listing.images[0].src} alt={listing.images[0].alt} className="size-20 shrink-0 rounded-field object-cover" />
        <div className="min-w-0">
          <p className="font-heading leading-tight font-bold">{listing.title}</p>
          <p className="text-muted-foreground mt-1 text-sm">{listing.location}</p>
          {listing.reviewCount > 0 && (
            <p className="mt-1 flex items-center gap-2 text-sm">
              <span className="font-bold">{listing.rating}</span>
              <Stars rating={listing.rating} />
              <span className="text-muted-foreground">({listing.reviewCount})</span>
            </p>
          )}
        </div>
      </div>

      {onChangeTrip ? (
        <div className="space-y-2 border-t px-5 py-4 text-sm">
          <DateRangeField trip={trip} onChange={(checkIn, checkOut) => changeDates(checkIn, checkOut)} />
          <GuestsField guests={trip.guests} max={listing.sleeps} onChange={(guests) => onChangeTrip({ ...trip, guests })} />
          <p className="text-muted-foreground text-xs">Check-in after {d.checkInTime} · check-out by {d.checkOutTime} · {q.nights} nights</p>
          {notice && <PriceNotice {...notice} />}
        </div>
      ) : (
        <dl className="grid grid-cols-2 gap-4 border-t px-5 py-4 text-sm">
          <div>
            <dt className="text-muted-foreground">Check-in</dt>
            <dd className="font-semibold">{formatDate(trip.checkIn)}</dd>
            <dd className="text-muted-foreground text-xs">after {d.checkInTime}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Check-out</dt>
            <dd className="font-semibold">{formatDate(trip.checkOut)}</dd>
            <dd className="text-muted-foreground text-xs">by {d.checkOutTime}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-muted-foreground">Guests</dt>
            <dd className="font-semibold">{trip.guests} guests · {q.nights} nights</dd>
          </div>
        </dl>
      )}

      {/* Total first, always all-in; fees one tap away */}
      <div className="bg-muted rounded-b-card px-5 py-4">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-heading text-2xl font-extrabold">{formatMoney(q.total)}</p>
          <p className="text-sm font-semibold">total, all fees and taxes</p>
        </div>
        {/* Split payment called out where all the prices are, right under the total */}
        {splitPayment && (
          <dl className="bg-card mt-3 space-y-1 rounded-field p-3 text-sm">
            <div className="flex justify-between font-bold"><dt>Due today</dt><dd>{formatMoney(q.dueToday)}</dd></div>
            <div className="flex justify-between"><dt>Due {formatDate(q.balanceDueDate)}</dt><dd>{formatMoney(q.dueLater)}</dd></div>
          </dl>
        )}
        {/* Affirm: no Evolve due-today/due-later split; the guest repays Affirm */}
        {affirm && (
          <p className="bg-card mt-3 rounded-field p-3 text-sm">
            <span className="font-bold">Financed through Affirm</span>, 3 to 12 months, subject to approval
          </p>
        )}
        <Collapsible defaultOpen={defaultOpen}>
          <CollapsibleTrigger className="group text-link mt-2 flex items-center gap-1 text-sm font-semibold">
            Price details
            <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" aria-hidden />
          </CollapsibleTrigger>
          <CollapsibleContent className="bg-card mt-3 rounded-field p-4">
            <PriceBreakdown q={q} />
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  )
}

type Notice = { perNight: number; total: number; nights: number }

/** Price-change message after new dates. Savings get a warmer, branded tone; increases stay plain and exact. */
function PriceNotice({ perNight, total, nights }: Notice) {
  const totalLine = `New total ${formatMoney(total)} for ${nights} nights, with all fees and taxes.`
  if (perNight < 0) {
    return (
      <div className="bg-accent-lime flex gap-2 rounded-field p-3" role="status">
        <PartyPopper className="text-teal-strong size-5 shrink-0" aria-hidden />
        <p><span className="font-bold">Nice pick! These dates save you {formatMoney(-perNight)} a night</span> compared to your previous dates. {totalLine}</p>
      </div>
    )
  }
  if (perNight > 0) {
    return (
      <div className="bg-accent-sun flex gap-2 rounded-field p-3" role="status">
        <Info className="size-5 shrink-0" aria-hidden />
        <p><span className="font-bold">These dates increase the nightly rate by {formatMoney(perNight)}.</span> {totalLine}</p>
      </div>
    )
  }
  return <p className="bg-muted rounded-field p-3" role="status">{totalLine}</p>
}
