import { useEffect, useRef } from 'react'
import { BadgeCheck } from 'lucide-react'
import BookedCheck from '@/components/BookedCheck'

/** Hold on the success moment, then hand off to confirmation. Shorter when the guest prefers reduced motion. */
const HOLD_MS = 4000
const HOLD_REDUCED_MS = 2000

/**
 * Full-screen success state between Book now and confirmation. Replaces the hard cut with one beat that
 * says "it worked" before the detail page loads. CSS/SVG only; reduced motion shows the static end state.
 */
export default function BookingInterstitial({ onDone }: { onDone: () => void }) {
  // Ref so a checkout re-render during the hold can't restart the timer.
  const done = useRef(onDone)
  done.current = onDone
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = window.setTimeout(() => done.current(), reduced ? HOLD_REDUCED_MS : HOLD_MS)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div role="status" aria-live="polite" className="bg-background fixed inset-0 z-50 flex flex-col items-center justify-center px-4 text-center">
      <BookedCheck animate className="size-24" />
      <div className="booked-text mt-6">
        <p className="font-heading text-foreground text-3xl font-bold">You're booked</p>
        <p className="text-muted-foreground mt-2 text-sm">Confirmation EV-0312 is on its way to your email.</p>
      </div>
      {/* Same tile as the listing's "Book direct with Evolve" reassurance; claim limited to Evolve's own Best Rate Guarantee */}
      <div className="booked-tile border-hairline mt-8 flex items-center gap-3 rounded-field border p-3 text-left">
        <span className="bg-accent-teal text-teal-strong flex size-9 shrink-0 items-center justify-center rounded-full [&_svg]:size-5" aria-hidden>
          <BadgeCheck />
        </span>
        <div className="text-sm sm:whitespace-nowrap">
          <p className="font-bold leading-snug">You booked direct with Evolve</p>
          <p className="text-muted-foreground text-xs">You're covered by Evolve's Best Rate Guarantee.</p>
        </div>
      </div>
    </div>
  )
}
