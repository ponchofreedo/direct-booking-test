import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { REFUND_CUTOFF_TIME, formatDate, refundPolicyFor } from '@/data/listing'
import { useTrip } from '@/data/trip-context'

/**
 * Refund policy as a dated vertical timeline. Shared by listing, checkout and confirmation.
 * Line weight fades with the refund: ink (100%), teal (50%), faded (none). Dots: today filled,
 * then 2px and 1px rings. Tiers follow the guest's chosen check-in (trip context).
 */
export default function RefundTimeline() {
  const [trip] = useTrip()
  const tiers = refundPolicyFor(trip.checkIn).filter((t) => t.refundPercent > 0)
  const last = tiers[tiers.length - 1]
  const lines = ['bg-foreground', 'bg-primary']
  const dots = ['border-2', 'border']

  return (
    <ol className="text-sm">
      <li><Node dot="bg-foreground" label="Today" /></li>
      {tiers.map((t, i) => (
        <li key={t.until}>
          <Segment line={lines[i] ?? 'bg-border'}>
            <span className="font-semibold">{t.refundPercent}% refund</span> when you cancel before {formatOrdinal(t.until)}
          </Segment>
          <Node dot={cn('border-foreground bg-card', dots[i] ?? 'border')} label={`${formatDate(t.until)}, ${REFUND_CUTOFF_TIME}`} />
        </li>
      ))}
      {last && (
        <li>
          <Segment line="bg-border" last>
            <span className="font-semibold">Not eligible for refund</span> after {formatOrdinal(last.until)}
          </Segment>
        </li>
      )}
    </ol>
  )
}

/** "2027-02-26" -> "February 26th" */
function formatOrdinal(iso: string): string {
  const d = new Date(iso + 'T12:00:00')
  const n = d.getDate()
  const suffix = n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th'
  return `${d.toLocaleDateString('en-US', { month: 'long' })} ${n}${suffix}`
}

function Node({ dot, label }: { dot: string; label: string }) {
  return (
    <div className="flex items-center gap-3 font-bold">
      <span className={cn('size-3 shrink-0 rounded-full', dot)} aria-hidden />
      {label}
    </div>
  )
}

function Segment({ line, last = false, children }: { line: string; last?: boolean; children: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span aria-hidden className={cn('mx-[5px] w-0.5 shrink-0', line, last && 'rounded-b-full')} />
      <p className="py-3">{children}</p>
    </div>
  )
}
