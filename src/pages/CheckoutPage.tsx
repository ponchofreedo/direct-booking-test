import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import PriceBreakdown from '@/components/PriceBreakdown'
import RefundTimeline from '@/components/RefundTimeline'
import NotFound from '@/components/NotFound'
import { formatDate, formatMoney, getListing, quote, trip } from '@/data/listing'

export default function CheckoutPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const listing = getListing(id)
  if (!listing) return <NotFound />
  const q = quote(listing)

  return (
    <section className="space-y-4">
      <Link to={`/listing/${listing.id}`} className="text-muted-foreground text-sm underline">Back to listing</Link>
      <h1 className="text-xl font-semibold">Checkout</h1>
      <Card>
        <CardHeader>
          <CardTitle>{listing.title}</CardTitle>
          <p className="text-muted-foreground text-sm">
            {formatDate(trip.checkIn)} to {formatDate(trip.checkOut)} · {trip.guests} guests
          </p>
        </CardHeader>
        <CardContent><PriceBreakdown q={q} /></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Cancellation policy</CardTitle></CardHeader>
        <CardContent><RefundTimeline /></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Guest details and payment</CardTitle></CardHeader>
        <CardContent className="text-muted-foreground text-sm">Placeholder form. No real data is collected.</CardContent>
      </Card>
      <Button className="w-full" onClick={() => navigate(`/confirmation/${listing.id}`)}>
        Book now · {formatMoney(q.total)}
      </Button>
    </section>
  )
}
