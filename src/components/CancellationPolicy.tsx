import { Banknote } from 'lucide-react'
import RefundTimeline from '@/components/RefundTimeline'
import { REFUND_CUTOFF_TIME, formatDate, type Quote } from '@/data/listing'
import { cn } from '@/lib/utils'

/**
 * Cancellation policy: the same icon and title as the checkout banner, then the refund timeline
 * on a white inner card (each tier as a plain sentence on its segment).
 * Dates follow the guest's chosen trip.
 */
export default function CancellationPolicy({ q, id, className }: { q: Quote; id?: string; className?: string }) {
  return (
    <section id={id} className={cn('bg-muted scroll-mt-6 rounded-card p-5 text-sm', className)}>
      <div className="flex items-center gap-3">
        <span className="bg-primary/25 text-teal-strong grid size-12 shrink-0 place-items-center rounded-full">
          <Banknote className="size-6" aria-hidden />
        </span>
        <h2 className="font-heading text-lg leading-tight font-bold">
          Free cancellation until {formatDate(q.fullRefundUntil)}, {REFUND_CUTOFF_TIME}
        </h2>
      </div>
      <div className="bg-card mt-4 rounded-field p-4">
        <RefundTimeline />
        <p className="text-muted-foreground mt-3 text-xs">Times are in the listing's time zone. Refunds are processed to the original payment method.</p>
      </div>
    </section>
  )
}
