import { formatMoney, type Quote } from '@/data/listing'

/** Placeholder price breakdown. Reads only from a Quote, never computes prices itself. */
export default function PriceBreakdown({ q }: { q: Quote }) {
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between">
        <dt>{formatMoney(q.nightlyRate)} x {q.nights} nights</dt>
        <dd>{formatMoney(q.lodging)}</dd>
      </div>
      {q.fees.map((f) => (
        <div key={f.id}>
          <div className="flex justify-between">
            <dt>{f.label}</dt>
            <dd>{formatMoney(f.amount)}</dd>
          </div>
          <p className="text-muted-foreground text-xs">{f.explanation}</p>
        </div>
      ))}
      <div className="flex justify-between">
        <dt>Taxes</dt>
        <dd>{formatMoney(q.taxes)}</dd>
      </div>
      <div className="flex justify-between border-t pt-2 font-semibold">
        <dt>Total</dt>
        <dd>{formatMoney(q.total)}</dd>
      </div>
    </dl>
  )
}
