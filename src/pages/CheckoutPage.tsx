import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Banknote, Check, Clock, ChevronLeft, CreditCard, Home, Info, Landmark, Lock, Receipt, Wallet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import CancellationPolicy from '@/components/CancellationPolicy'
import NotFound from '@/components/NotFound'
import TripSummary from '@/components/checkout/TripSummary'
import SaveTripDialog from '@/components/checkout/SaveTripDialog'
import BookingInterstitial from '@/components/checkout/BookingInterstitial'
import { cn } from '@/lib/utils'
import { REFUND_CUTOFF_TIME, formatDate, formatMoney, getListing, quote } from '@/data/listing'
import { useTrip } from '@/data/trip-context'

/** Evolve offers a deposit or Affirm financing, never pay-in-full (evolve.com checkout, Dec 9). */
type PayPlan = 'split' | 'affirm'
type Step = 'plan' | 'details' | 'payment'
type Method = 'card' | 'bank' | 'google'
const METHODS: { id: Method; label: string; icon: typeof CreditCard }[] = [
  { id: 'card', label: 'Credit/debit card', icon: CreditCard },
  { id: 'bank', label: 'Bank', icon: Landmark },
  { id: 'google', label: 'Google Pay', icon: Wallet },
]

/** MOCK: shown in step summaries when the demo skips typing, so the flow can be clicked through. */
const MOCK_GUEST = { name: 'Alex Rivera', email: 'alex@example.com' }

/**
 * Redesigned checkout (the drop-off). One scrolling page, mobile-first.
 * Order answers the guest's questions before asking for a card: what am I paying (total first),
 * can I back out (refund date), when am I charged (balance = refund deadline), then details and payment.
 * Every number comes from quote(). The only red CTA on this page is "Book now".
 */
export default function CheckoutPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const listing = getListing(id)
  const [plan, setPlan] = useState<PayPlan>('split')
  const [saveOpen, setSaveOpen] = useState(false)
  const [booked, setBooked] = useState(false)
  const [promoOpen, setPromoOpen] = useState(false)
  useReturnPrompt(() => setSaveOpen(true))
  const [trip, setTrip] = useTrip()
  // Accordion: one form step open at a time; done steps collapse to a summary with "Change".
  const [open, setOpen] = useState<Step | null>('plan')
  const [planDone, setPlanDone] = useState(false)
  const [details, setDetails] = useState({ first: '', last: '', email: '', phone: '' })
  const [detailsDone, setDetailsDone] = useState(false)
  const [card, setCard] = useState('')
  const [method, setMethod] = useState<Method>('card')
  const [paymentLabel, setPaymentLabel] = useState<string | null>(null)
  const paymentDone = paymentLabel !== null
  // With Affirm there is no card step here: Affirm collects payment after the redirect.
  const paymentReady = plan === 'affirm' || paymentDone
  const fullName = [details.first, details.last].filter(Boolean).join(' ') || MOCK_GUEST.name
  /** After finishing a step, open the first step that still isn't done (or none). */
  function advance(done: Record<Step, boolean>) {
    setOpen((['plan', 'details', 'payment'] as Step[]).find((k) => !done[k]) ?? null)
  }
  function completePayment(label: string) {
    setPaymentLabel(label)
    advance({ plan: planDone, details: detailsDone, payment: true })
  }

  if (!listing) return <NotFound />
  const q = quote(listing, trip)
  const refundBy = `${formatDate(q.fullRefundUntil)}, ${REFUND_CUTOFF_TIME}`

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-16 lg:px-6">
      <Link to={`/listing/${listing.id}`} className="text-link inline-flex items-center gap-1 text-sm font-semibold">
        <ChevronLeft className="size-4" aria-hidden /> Back to home details
      </Link>
      <h1 className="mt-4 text-3xl">Confirm and book</h1>

      {/* Cancellation front and center: the main trust cue, before any form field (treatment from evolve.com's "Book with confidence" card) */}
      <div className="bg-muted mt-6 flex items-center gap-4 rounded-card p-5">
        <span className="bg-primary/25 text-teal-strong grid size-14 shrink-0 place-items-center rounded-full">
          <Banknote className="size-7" aria-hidden />
        </span>
        <div className="text-sm">
          <p className="font-heading text-lg font-bold">Free cancellation until {refundBy}</p>
          <p>
            Plans change, and that's okay. If yours do before then, you'll get every dollar back.{' '}
            <a href="#refund-policy" className="text-link font-semibold underline-offset-2 hover:underline">See details</a>
          </p>
        </div>
      </div>

      <div className="mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12">
        {/* Summary: first on phones, sticky sidebar on desktop */}
        <aside className="lg:order-last">
          <div className="space-y-4 lg:sticky lg:top-6">
            <TripSummary listing={listing} q={q} onChangeTrip={setTrip} splitPayment={plan === 'split'} affirm={plan === 'affirm'} />
            {/* Availability: honest status, no countdown or scarcity claim (MOCK: every date shows as available) */}
            <ul className="bg-accent-teal rounded-card p-5 text-sm">
              <Cue icon={<Clock aria-hidden />} title="Good news, these dates are open">Book now to claim them.</Cue>
            </ul>
            <Reassurance />
          </div>
        </aside>

        <form
          className="mt-8 space-y-8 lg:mt-0"
          onSubmit={(e) => {
            e.preventDefault()
            // Book now with a step still open: send the guest to the first unfinished step instead of failing.
            if (!planDone) { setOpen('plan'); document.getElementById('step-1')?.scrollIntoView({ behavior: 'smooth' }); return }
            if (!detailsDone) { setOpen('details'); document.getElementById('step-2')?.scrollIntoView({ behavior: 'smooth' }); return }
            if (!paymentReady) { setOpen('payment'); document.getElementById('step-3')?.scrollIntoView({ behavior: 'smooth' }); return }
            setBooked(true)
          }}
        >
          {/* 1. When to pay */}
          <StepSection
            n={1} title="Choose when to pay" open={open === 'plan'} done={planDone}
            onChange={() => setOpen('plan')}
            summary={plan === 'split'
              ? <><strong>Pay {formatMoney(q.dueToday)} today</strong>, {formatMoney(q.dueLater)} on {formatDate(q.balanceDueDate)}</>
              : <><strong>Finance {formatMoney(q.total)} with Affirm</strong>, 3 to 12 months</>}
          >
            <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Payment plan">
              <PlanOption
                checked={plan === 'split'} onSelect={() => setPlan('split')}
                title={`Pay ${formatMoney(q.dueToday)} today`}
                badge="Most flexible"
              >
                The remaining {formatMoney(q.dueLater)} is charged automatically on {formatDate(q.balanceDueDate)}, the last
                day for a full refund. Cancel before then and you get everything back.
              </PlanOption>
              <PlanOption checked={plan === 'affirm'} onSelect={() => setPlan('affirm')} title="Pay over time with Affirm">
                Finance the full {formatMoney(q.total)} total, all fees and taxes included, and pay it back over 3 to 12 months.
                Subject to approval.
              </PlanOption>
            </div>
            {plan === 'affirm' && (
              <div className="bg-muted mt-3 flex gap-3 rounded-field p-4 text-sm">
                <Info className="text-teal-strong mt-0.5 size-5 shrink-0" aria-hidden />
                <p>
                  <strong>You'll repay Affirm, not Evolve.</strong> After you continue, you'll be redirected to Affirm to check
                  your eligibility and choose a plan. Your booking total stays {formatMoney(q.total)}, and the same free
                  cancellation applies until {refundBy}, with any refund handled through Affirm.
                </p>
              </div>
            )}
            <Button type="button" variant="outline" className="mt-4 w-full" onClick={() => { setPlanDone(true); advance({ plan: true, details: detailsDone, payment: paymentReady }) }}>
              Continue
            </Button>
          </StepSection>

          {/* 2. Contact: collapses to a one-line summary once done */}
          <StepSection
            n={2} title="Your details" open={open === 'details'} done={detailsDone}
            onChange={() => setOpen('details')}
            summary={<>{fullName}<br />{details.email || MOCK_GUEST.email}</>}
            note="No account needed. We only use these to send your confirmation and check-in info."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="first" label="First name" autoComplete="given-name" value={details.first} onChange={(e) => setDetails({ ...details, first: e.target.value })} />
              <Field id="last" label="Last name" autoComplete="family-name" value={details.last} onChange={(e) => setDetails({ ...details, last: e.target.value })} />
              <Field id="email" label="Email" type="email" autoComplete="email" className="sm:col-span-2" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} />
              <Field id="phone" label="Mobile number" type="tel" autoComplete="tel" className="sm:col-span-2" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} />
            </div>
            <label className="mt-4 flex items-start gap-3 text-sm">
              <input type="checkbox" className="accent-[var(--evolve-teal-strong)] mt-1 size-4 shrink-0" />
              Send me travel ideas and offers from Evolve (optional)
            </label>
            <Button type="button" variant="outline" className="mt-4 w-full" onClick={() => { setDetailsDone(true); advance({ plan: planDone, details: true, payment: paymentReady }) }}>
              {plan === 'affirm' ? 'Continue' : 'Continue to payment'}
            </Button>
          </StepSection>

          {/* 3. Payment: wallets complete in one tap; card collapses to "Card ending 1234" */}
          {plan === 'affirm' ? (
            // Affirm: no card, bank or wallet here. The step stays visible so the numbering holds, collapsed with a note.
            <StepSection n={3} title="Payment" open={false} done locked onChange={() => {}}
              summary={<><strong>Handled by Affirm.</strong> You'll set up your payments with Affirm after you continue.</>}>
              {null}
            </StepSection>
          ) : (
          <StepSection
            n={3} title="Payment" open={open === 'payment'} done={paymentDone}
            onChange={() => setOpen('payment')}
            summary={paymentLabel}
          >
            <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Payment method">
              {METHODS.map((m) => (
                <button key={m.id} type="button" role="radio" aria-checked={method === m.id} onClick={() => setMethod(m.id)}
                  className={cn('flex flex-col items-start gap-1 rounded-field border-2 p-3 text-left text-sm font-semibold transition-colors',
                    method === m.id ? 'border-primary bg-accent-teal' : 'border-border hover:bg-muted')}>
                  <m.icon className="size-5" aria-hidden />
                  {m.label}
                </button>
              ))}
            </div>
            {method === 'bank' && (
              <p className="bg-muted mt-4 rounded-field p-4 text-sm">You'll sign in to your bank in a secure window to connect your account.</p>
            )}
            {method === 'google' && (
              <p className="bg-muted mt-4 rounded-field p-4 text-sm">You'll confirm with Google Pay in a secure window.</p>
            )}
            {method === 'card' && <div className="mt-4 grid grid-cols-2 gap-4">
              <Field id="card" label="Card number" inputMode="numeric" autoComplete="cc-number" placeholder="1234 1234 1234 1234" className="col-span-2" value={card} onChange={(e) => setCard(e.target.value)} />
              <Field id="exp" label="Expiration" autoComplete="cc-exp" placeholder="MM / YY" />
              <Field id="cvc" label="Security code" inputMode="numeric" autoComplete="cc-csc" placeholder="CVC" />
              <Field id="zip" label="Billing ZIP code" inputMode="numeric" autoComplete="postal-code" className="col-span-2 sm:col-span-1" />
            </div>}
            <div className="mt-4">
              {promoOpen ? (
                <div className="flex items-end gap-2">
                  <Field id="promo" label="Travel credit or promo code" className="flex-1" />
                  <Button type="button" variant="outline" className="h-11">Apply</Button>
                </div>
              ) : (
                <button type="button" onClick={() => setPromoOpen(true)} className="text-link text-sm font-semibold underline-offset-2 hover:underline">
                  Have a travel credit or promo code?
                </button>
              )}
            </div>
            <Button type="button" variant="outline" className="mt-4 w-full" onClick={() => completePayment(
              method === 'card' ? `Card ending ${(card.replace(/\D/g, '') || '4242').slice(-4)}` : method === 'bank' ? 'Bank account' : 'Google Pay',
            )}>
              {method === 'card' ? 'Use this card' : method === 'bank' ? 'Use bank account' : 'Use Google Pay'}
            </Button>
          </StepSection>
          )}

          {/* 4. Cancellation, right before commitment */}

          {/* Commit */}
          <div className="space-y-3">
            {/* Refund policy right before commitment */}
            <CancellationPolicy q={q} id="refund-policy" />
            {/* Required agreement, same wording as evolve.com's checkout (Dec 9) */}
            <label className="mt-8! flex items-start gap-3 text-sm">
              <input type="checkbox" required className="accent-[var(--evolve-teal-strong)] mt-1 size-4 shrink-0" />
              <span>
                I have read and agree to the terms of the <span className="text-link font-semibold">Rental Agreement</span>, including
                Evolve's <span className="text-link font-semibold">Inclusion and Community Behavior Policy</span>.
              </span>
            </label>
            <Button type="submit" variant="cta" size="lg" className="mt-6! w-full">
              {plan === 'affirm' ? 'Continue with Affirm' : `Book now · Pay ${formatMoney(q.dueToday)}`}
            </Button>
            {plan === 'split' ? (
              <p className="text-center text-sm font-semibold">
                The remaining {formatMoney(q.dueLater)} is due by {formatDate(q.balanceDueDate)}.
              </p>
            ) : (
              <p className="text-center text-sm font-semibold">
                You'll finish on Affirm. Financing is subject to approval, and you'll repay Affirm, not Evolve.
              </p>
            )}
            <p className="text-muted-foreground flex items-center justify-center gap-1 text-center text-xs">
              <Lock className="size-3" aria-hidden /> Secure checkout. Free cancellation until {refundBy}.
            </p>
            <Button type="button" variant="link" className="w-full" onClick={() => setSaveOpen(true)}>
              Not ready? Save or share this trip
            </Button>
          </div>
        </form>
      </div>

      <SaveTripDialog listing={listing} q={q} open={saveOpen} onClose={() => setSaveOpen(false)} />
      {booked && (
        <BookingInterstitial
          onDone={() => {
            window.scrollTo(0, 0)
            navigate(`/confirmation/${listing.id}`, { state: { plan } })
          }}
        />
      )}
    </div>
  )
}

/** Trust cues, borrowed from VRBO/Airbnb patterns. Copy is ours; claims are limited to what the prototype guarantees. */
function Reassurance() {
  return (
    <ul className="bg-muted space-y-4 rounded-card p-5 text-sm">
      <Cue icon={<Receipt aria-hidden />} title="No hidden fees">
        The total includes every fee and tax. Nothing is added after you book.
      </Cue>
      {/* "Best Rate Guarantee" and "24/7 support" are evolve.com's own checkout claims (Dec 9), not ours. */}
      <Cue icon={<Home aria-hidden />} title="Book direct: Best Rate Guarantee">
        Evolve manages this home, with 24/7 support during your stay.
      </Cue>
    </ul>
  )
}

function Cue({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="text-teal-strong mt-0.5 shrink-0 [&_svg]:size-5">{icon}</span>
      <div>
        <p className="font-bold">{title}</p>
        <p className="text-muted-foreground">{children}</p>
      </div>
    </li>
  )
}

/** Collapsible form step. Open: full fields. Done and closed: one-line summary plus "Change". */
function StepSection({ n, title, note, open, done, locked, summary, onChange, children }: {
  n: number; title: string; note?: string; open: boolean; done: boolean; locked?: boolean; summary: ReactNode; onChange: () => void; children: ReactNode
}) {
  return (
    <section id={`step-${n}`} className={cn('scroll-mt-6', !open && n < 3 && 'border-b pb-6')}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="flex items-center gap-3 text-xl">
          <span className={cn('grid size-6 shrink-0 place-items-center rounded-full border font-sans text-xs font-bold',
            done && !open ? 'border-primary bg-accent-teal text-teal-strong' : 'border-primary text-teal-strong')}>
            {done && !open ? <Check className="size-3" aria-label="Done" /> : n}
          </span>
          {title}
        </h2>
        {!open && done && !locked && (
          <Button type="button" variant="link" size="sm" className="px-0" onClick={onChange}>Change</Button>
        )}
      </div>
      {open ? (
        <>
          {note && <p className="text-muted-foreground mt-1 text-sm">{note}</p>}
          <div className="mt-4">{children}</div>
        </>
      ) : done ? (
        <p className="mt-2 pl-9 text-sm">{summary}</p>
      ) : (
        <p className="text-muted-foreground mt-2 pl-9 text-sm">Finish the step above first.</p>
      )}
    </section>
  )
}

function PlanOption({ checked, onSelect, title, badge, children }: {
  checked: boolean; onSelect: () => void; title: string; badge?: string; children: ReactNode
}) {
  return (
    <label className={cn('flex cursor-pointer gap-3 rounded-field border-2 p-4 transition-colors', checked ? 'border-primary bg-accent-teal' : 'border-border')}>
      <input type="radio" name="plan" checked={checked} onChange={onSelect} className="accent-[var(--evolve-teal-strong)] mt-1 size-4 shrink-0" />
      <span className="text-sm">
        <span className="flex flex-wrap items-center gap-2 font-bold">
          {title}
          {badge && <span className="bg-tag text-tag-foreground rounded-full px-2 py-0.5 text-xs">{badge}</span>}
        </span>
        <span className="mt-1 block">{children}</span>
      </span>
    </label>
  )
}

function Field({ id, label, className, ...props }: { id: string; label: string; className?: string } & ComponentProps<'input'>) {
  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} {...props} />
    </div>
  )
}

/**
 * Leave-tab recovery: when the guest switches away and comes back (often to check with someone),
 * offer the save/share sheet once. Replaces evolve.com's "This property is popular!" popup.
 */
function useReturnPrompt(onReturn: () => void) {
  const shown = useRef(false)
  const cb = useRef(onReturn)
  useEffect(() => { cb.current = onReturn })
  useEffect(() => {
    let left = false
    const onVis = () => {
      if (document.hidden) { left = true; return }
      if (left && !shown.current) { shown.current = true; cb.current() }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])
}
