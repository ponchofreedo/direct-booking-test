import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { useLocation, useParams } from 'react-router-dom'
import { CalendarClock, Check, CreditCard, LifeBuoy, Users, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import BookedCheck from '@/components/BookedCheck'
import CancellationPolicy from '@/components/CancellationPolicy'
import NotFound from '@/components/NotFound'
import TripSummary from '@/components/checkout/TripSummary'
import { REFUND_CUTOFF_TIME, addDays, formatDate, formatMoney, formatShortRange, getListing, quote } from '@/data/listing'
import { useTrip } from '@/data/trip-context'

/**
 * Confirmation ("after"). Light by design: the goal is look-to-book, so this screen's job is to prove
 * the price held (same number on every screen, nothing added later), make the balance charge and the
 * refund deadline impossible to miss, and hand the trip to the rest of the group.
 */
export default function ConfirmationPage() {
  const { id = '' } = useParams()
  const { state } = useLocation() as { state: { plan?: 'split' | 'affirm' } | null }
  const plan = state?.plan ?? 'split'
  const listing = getListing(id)
  const [copied, setCopied] = useState(false)
  const [trip] = useTrip()
  if (!listing) return <NotFound />
  const q = quote(listing, trip)
  // Proposed feature (assumption): reminder email 3 days before the balance charge
  const reminderDate = addDays(q.balanceDueDate, -3)

  async function shareTrip() {
    const text = `We're booked: ${listing!.title}, ${formatShortRange(trip.checkIn, trip.checkOut)}. ${window.location.origin}/listing/${listing!.id}`
    try {
      if (navigator.share) { await navigator.share({ text }); return }
      await navigator.clipboard.writeText(text)
    } catch { /* cancelled or blocked */ }
    setCopied(true)
  }

  // Quick fade in after the booking interstitial (tw-animate-css), off for reduced motion
  return (
    <div className="animate-in fade-in mx-auto max-w-6xl px-4 pt-6 pb-16 duration-300 motion-reduce:animate-none lg:px-6">
      <div className="flex items-center gap-3">
        <BookedCheck className="size-8" />
        <h1 className="text-3xl">You're booked</h1>
      </div>
      <p className="text-muted-foreground mt-2 text-sm">
        Confirmation EV-0312 is on its way to your email. Check-in details arrive closer to your trip.
      </p>

      <div className="mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12">
        <aside className="lg:order-last">
          <TripSummary listing={listing} q={q} affirm={plan === 'affirm'} />
          {/* Manage booking (visual only). Teal outline, never red: red stays reserved for Reserve and Book now */}
          <div className="mt-4 grid gap-2">
            {plan === 'split' && (
              <Button variant="outline" className="w-full"><CreditCard aria-hidden /> Pay balance ({formatMoney(q.dueLater)})</Button>
            )}
            <Button variant="outline" className="w-full"><XCircle aria-hidden /> Cancel booking</Button>
            <Button variant="outline" className="w-full"><LifeBuoy aria-hidden /> Need support</Button>
          </div>
        </aside>

        <div className="mt-8 space-y-6 lg:mt-0">
          {/* Price held: the same number the guest saw on every screen */}
          <Block icon={<Check aria-hidden />} title="What you saw is what you paid">
            <ol className="grid grid-cols-3 gap-2 text-center text-sm">
              {['Listing', 'Checkout', 'Booked'].map((step) => (
                <li key={step} className="bg-accent-teal rounded-field px-2 py-3">
                  <p className="text-muted-foreground text-xs font-semibold">{step}</p>
                  <p className="font-bold">{formatMoney(q.total)}</p>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm">
              {formatMoney(q.total)} is your final price, with every fee and tax included. Booked direct under Evolve's Best Rate
              Guarantee, with no promo code needed, and nothing will be added later.
            </p>
          </Block>

          {/* What happens next: one timeline that shows the balance charge and the refund deadline are the same moment */}
          <Block icon={<CalendarClock aria-hidden />} title="What happens next">
            <ol className="text-sm">
              <TimelineRow dot="bg-foreground" line="bg-foreground" date="Today">
                {plan === 'split'
                  ? <>{formatMoney(q.dueToday)} charged</>
                  : <>{formatMoney(q.total)} financed through Affirm. You'll make your payments to Affirm, not Evolve. Nothing is due to Evolve.</>}
              </TimelineRow>
              {plan === 'split' && (
                <>
                  <TimelineRow dot="border-2 border-foreground bg-card" line="bg-primary" date={formatDate(reminderDate)}>
                    Reminder email before your balance is charged{' '}
                    <span className="text-muted-foreground rounded-full border px-2 py-0.5 text-xs font-semibold whitespace-nowrap">Proposed feature</span>
                  </TimelineRow>
                  <TimelineRow dot="border border-foreground bg-card" line="bg-border" date={`${formatDate(q.balanceDueDate)}, ${REFUND_CUTOFF_TIME}`}>
                    {formatMoney(q.dueLater)} balance charged automatically, and your free-cancellation window closes.{' '}
                    <button type="button" className="text-link font-semibold underline-offset-2 hover:underline">Pay balance now</button>
                  </TimelineRow>
                </>
              )}
              <TimelineRow dot="bg-primary" date={`Check-in, ${formatDate(trip.checkIn)}`} last>
                Check-in details arrive by email closer to your trip.
              </TimelineRow>
            </ol>
          </Block>

          {/* Cancellation, same component and numbers as listing and checkout */}
          <CancellationPolicy q={q} />

          <div className="space-y-2">
            <Button variant="outline" size="lg" className="w-full" onClick={shareTrip}>
              {copied ? <><Check aria-hidden /> Trip details copied</> : <><Users aria-hidden /> Share the trip with your group</>}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Block({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section className="rounded-card border p-5">
      <h2 className="flex items-center gap-2 text-lg">
        <span className="text-teal-strong [&_svg]:size-5">{icon}</span>
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}

/**
 * One step of "What happens next". Same visual language as the shared RefundTimeline:
 * ink line while a full refund applies, faded after it closes; dots filled for today, rings for later dates.
 */
function TimelineRow({ dot, line, date, last = false, children }: { dot: string; line?: string; date: string; last?: boolean; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <div className="flex flex-col items-center">
        <span className={cn('mt-1 size-3 shrink-0 rounded-full', dot)} aria-hidden />
        {!last && <span className={cn('w-0.5 flex-1', line)} aria-hidden />}
      </div>
      <div className={cn(!last && 'pb-5')}>
        <p className="font-bold">{date}</p>
        <p className="mt-1">{children}</p>
      </div>
    </li>
  )
}
