import { useState } from 'react'
import { Check, Link2, Mail, ShieldCheck, Users, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { REFUND_CUTOFF_TIME, formatDate, formatMoney, formatShortRange, type Listing, type Quote } from '@/data/listing'

/**
 * Recovery path for hesitating guests. Replaces evolve.com's leave-tab popup ("This property is popular!"),
 * which uses unverified scarcity. Instead: restate the exact total and refund date, and help the guest
 * bring in co-deciders or come back later. Opened by the "Not ready?" link or when the guest returns to the tab.
 * Share/email are mock (no backend).
 */
export default function SaveTripDialog({ listing, q, open, onClose }: { listing: Listing; q: Quote; open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)
  if (!open) return null

  const url = typeof window !== 'undefined' ? `${window.location.origin}/listing/${listing.id}` : ''
  const { trip, fullRefundUntil } = q
  const shareText = `${listing.title}, ${formatShortRange(trip.checkIn, trip.checkOut)}. ${formatMoney(q.total)} total with all fees and taxes, free cancellation until ${formatDate(fullRefundUntil)}.`

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: listing.title, text: shareText, url })
        return
      }
    } catch {
      /* user cancelled the share sheet */
      return
    }
    copy()
  }
  async function copy() {
    try { await navigator.clipboard.writeText(`${shareText} ${url}`) } catch { /* clipboard blocked: still show state in prototype */ }
    setCopied(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="save-trip-title" onClick={onClose}>
      <div className="bg-card w-full max-w-md rounded-t-card p-6 shadow-lg sm:rounded-card" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <h2 id="save-trip-title" className="text-xl leading-tight">Need to check with your group?</h2>
          <button onClick={onClose} aria-label="Close" className="-m-1 p-1"><X className="size-5" aria-hidden /></button>
        </div>
        <p className="text-muted-foreground mt-2 text-sm">Here's exactly what you'd pay. Share it or send it to yourself, and pick up where you left off.</p>

        <div className="bg-muted mt-4 space-y-1 rounded-field p-4 text-sm">
          <p className="font-semibold">{formatShortRange(trip.checkIn, trip.checkOut)} · {trip.guests} guests</p>
          <p><span className="font-heading text-lg font-extrabold">{formatMoney(q.total)}</span> total, all fees and taxes</p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="text-teal-strong size-4 shrink-0" aria-hidden />
            Free cancellation until {formatDate(fullRefundUntil)}, {REFUND_CUTOFF_TIME}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="outline" onClick={share}><Users aria-hidden /> Share with group</Button>
          <Button variant="outline" onClick={copy}>{copied ? <><Check aria-hidden /> Copied</> : <><Link2 aria-hidden /> Copy link</>}</Button>
        </div>

        <form className="mt-4 space-y-2" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <Label htmlFor="save-email">Email me this quote</Label>
          <div className="flex gap-2">
            <Input id="save-email" type="email" placeholder="you@example.com" autoComplete="email" />
            <Button type="submit" variant="outline" className="h-11 shrink-0"><Mail aria-hidden /> {sent ? 'Sent' : 'Send'}</Button>
          </div>
        </form>

        <Button className="mt-6 w-full" size="lg" onClick={onClose}>Continue booking</Button>
      </div>
    </div>
  )
}
