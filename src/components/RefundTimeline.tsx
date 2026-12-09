import { formatDate, refundPolicy } from '@/data/listing'

/** Placeholder list of refund tiers from the mock policy. */
export default function RefundTimeline() {
  return (
    <ul className="space-y-1 text-sm">
      {refundPolicy.map((t) => (
        <li key={t.until} className="flex justify-between">
          <span>{t.label}</span>
          <span className="text-muted-foreground">until {formatDate(t.until)}</span>
        </li>
      ))}
    </ul>
  )
}
