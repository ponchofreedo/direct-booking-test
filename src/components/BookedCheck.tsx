import { cn } from '@/lib/utils'

/**
 * The "booked" mark: a teal-strong ring with a check. Shared by the booking interstitial (animated:
 * ring fills clockwise from 12 o'clock, then the check draws) and the confirmation heading (static),
 * so the end state of the animation and the confirmation icon are the same drawing. No visual jump.
 * pathLength=1 lets the CSS keyframes in index.css animate dashoffset from 1 to 0 for any size.
 */
export default function BookedCheck({ animate = false, className }: { animate?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 52 52" fill="none" aria-hidden className={cn('text-teal-strong shrink-0', className)}>
      {/* Track: the bordered circle before it fills */}
      <circle cx="26" cy="26" r="23" stroke="var(--border)" strokeWidth="3.5" />
      {/* Fill: starts at 12 o'clock (rotated -90deg) and runs clockwise */}
      <circle
        cx="26" cy="26" r="23" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"
        pathLength={1} strokeDasharray="1" transform="rotate(-90 26 26)"
        className={cn(animate && 'booked-ring')}
      />
      <path
        d="M16 27l7 7 13-14" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"
        pathLength={1} strokeDasharray="1"
        className={cn(animate && 'booked-check')}
      />
    </svg>
  )
}
