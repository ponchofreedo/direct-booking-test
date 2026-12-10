import { Link } from 'react-router-dom'
import { Banknote, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import PriceBreakdown from '@/components/PriceBreakdown'
import { DateRangeField, GuestsField } from '@/components/checkout/TripFields'
import Stars from '@/components/Stars'
import { cn } from '@/lib/utils'
import { useTrip } from '@/data/trip-context'
import {
  REFUND_CUTOFF_TIME, formatDate, formatMoney,
  type Listing, type Quote,
} from '@/data/listing'

/**
 * Booking widget. Total first (always all-in), fees one tap away with one-line explanations,
 * payment split, and the full-refund deadline as a plain trust cue. All numbers from quote().
 * `showCta` is false for the inline phone copy, where the sticky bottom bar carries Reserve,
 * so only one red CTA is ever visible on the listing page.
 */
export default function BookingWidget({ listing, q, showCta = true, className }: { listing: Listing; q: Quote; showCta?: boolean; className?: string }) {
  const [, setTrip] = useTrip()
  return (
    <div className={cn('bg-card rounded-card border border-hairline shadow-lg', className)}>
      {/* Total first */}
      <div className="bg-accent-teal rounded-t-card px-6 pt-6 pb-5">
        <p className="font-heading text-3xl font-extrabold">{formatMoney(q.total)} total</p>
        <p className="text-sm font-semibold">
          for {q.nights} nights · includes all fees and taxes
        </p>
        <p className="text-muted-foreground mt-1 text-sm">{formatMoney(q.perNightAllIn)} avg. per night, all in</p>
        {listing.reviewCount > 0 && (
          <a href="#reviews" className="mt-2 flex items-center gap-2 text-sm">
            <span className="font-bold">{listing.rating}</span>
            <Stars rating={listing.rating} />
            <span className="text-link font-semibold">{listing.reviewCount} reviews</span>
          </a>
        )}
      </div>

      <div className="space-y-4 p-6">
        {/* Trip fields: same live date and guest fields as checkout; changes apply at once via shared trip state */}
        <div className="space-y-2 text-sm">
          <DateRangeField trip={q.trip} onChange={(checkIn, checkOut) => setTrip({ ...q.trip, checkIn, checkOut })} />
          <GuestsField guests={q.trip.guests} max={listing.sleeps} onChange={(guests) => setTrip({ ...q.trip, guests })} />
        </div>

        {/* All-in total is the Price details toggle; Reserve, then the payment split below it */}
        <Collapsible className="border-t pt-4">
          <CollapsibleTrigger className="group flex w-full items-center justify-between gap-2 py-1 text-left text-sm font-bold">
            <span>Total, incl. taxes and fees</span>
            <span className="flex items-center gap-1">
              {formatMoney(q.total)}
              <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" aria-hidden />
            </span>
          </CollapsibleTrigger>
          <CollapsibleContent className="pt-3">
            <PriceBreakdown q={q} />
          </CollapsibleContent>
        </Collapsible>

        {showCta && (
          <div className="space-y-2">
            <Button asChild variant="cta" size="lg" className="w-full">
              <Link to={`/checkout/${listing.id}`}>Reserve</Link>
            </Button>
            <p className="text-center text-xs font-semibold">You won't be charged yet</p>
          </div>
        )}

        {/* Payment split */}
        <dl className="space-y-1 text-sm">
          <div className="flex justify-between">
            <dt>Due today</dt>
            <dd className="font-semibold">{formatMoney(q.dueToday)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Due {formatDate(q.balanceDueDate)}</dt>
            <dd>{formatMoney(q.dueLater)}</dd>
          </div>
        </dl>
        <p className="text-muted-foreground -mt-2 text-xs">Or pay over time with Affirm at checkout.</p>

        {/* Refund deadline as a trust cue */}
        {/* Same treatment as the checkout banner: pale surface, teal circle with the cash icon */}
        <div className="bg-muted flex items-start gap-3 rounded-field p-4 text-sm">
          <span className="bg-primary/25 text-teal-strong grid size-10 shrink-0 place-items-center rounded-full">
            <Banknote className="size-5" aria-hidden />
          </span>
          <div>
            <p className="font-bold">Free cancellation until {formatDate(q.fullRefundUntil)}</p>
            <p>
              Full refund up to {REFUND_CUTOFF_TIME} that day.{' '}
              <a href="#cancellation" className="text-link font-semibold underline-offset-2 hover:underline">See policy</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Sticky bottom bar on phones: total + the single Reserve CTA. */
export function MobileReserveBar({ listing, q }: { listing: Listing; q: Quote }) {
  return (
    <div className="bg-background fixed inset-x-0 bottom-0 z-40 border-t px-4 py-3 shadow-[0_-4px_16px_rgb(0_0_0/0.06)] lg:hidden">
      <div className="mx-auto flex max-w-xl items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-heading text-lg leading-tight font-extrabold">{formatMoney(q.total)} total</p>
          <p className="text-muted-foreground truncate text-xs">
            {q.nights} nights · all fees and taxes · free cancellation until {formatDate(q.fullRefundUntil)}
          </p>
        </div>
        <Button asChild variant="cta" size="lg" className="shrink-0">
          <Link to={`/checkout/${listing.id}`}>Reserve</Link>
        </Button>
      </div>
    </div>
  )
}
