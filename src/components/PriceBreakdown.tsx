import { TAX_EXPLANATION, formatMoney, type Quote } from '@/data/listing'

/** Itemized price, each fee with a one-line explanation. Reads only from a Quote, never computes prices. */
export default function PriceBreakdown({ q, showTotal = true }: { q: Quote; showTotal?: boolean }) {
  return (
    <dl className="space-y-3 text-sm">
      <Row label={`${q.nights} nights · avg ${formatMoney(q.nightlyRate)}/night`} amount={q.lodging} />
      {q.fees.map((f) => (
        <Row key={f.id} label={f.label} amount={f.amount} note={f.explanation} />
      ))}
      <Row label="Taxes" amount={q.taxes} note={TAX_EXPLANATION} />
      {showTotal && (
        <div className="flex justify-between border-t pt-3 font-bold">
          <dt>Total</dt>
          <dd>{formatMoney(q.total)}</dd>
        </div>
      )}
    </dl>
  )
}

function Row({ label, amount, note }: { label: string; amount: number; note?: string }) {
  return (
    <div>
      <div className="flex justify-between gap-4">
        <dt className="font-medium">{label}</dt>
        <dd>{formatMoney(amount)}</dd>
      </div>
      {note && <p className="text-muted-foreground mt-0.5 text-xs">{note}</p>}
    </div>
  )
}
