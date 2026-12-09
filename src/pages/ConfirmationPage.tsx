import { Link, useParams } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import PriceBreakdown from '@/components/PriceBreakdown'
import RefundTimeline from '@/components/RefundTimeline'
import NotFound from '@/components/NotFound'
import { formatDate, getListing, quote, trip } from '@/data/listing'

export default function ConfirmationPage() {
  const { id = '' } = useParams()
  const listing = getListing(id)
  if (!listing) return <NotFound />
  const q = quote(listing)

  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">You're booked (mock)</h1>
      <p className="text-sm">
        {listing.title} · {formatDate(trip.checkIn)} to {formatDate(trip.checkOut)}
      </p>
      <Card>
        <CardHeader><CardTitle>What you paid</CardTitle></CardHeader>
        <CardContent><PriceBreakdown q={q} /></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Cancellation policy</CardTitle></CardHeader>
        <CardContent><RefundTimeline /></CardContent>
      </Card>
      <Link to="/" className="text-sm underline">Back to search</Link>
    </section>
  )
}
