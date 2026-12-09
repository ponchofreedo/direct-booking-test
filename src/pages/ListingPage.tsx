import { Link, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import PriceBreakdown from '@/components/PriceBreakdown'
import RefundTimeline from '@/components/RefundTimeline'
import NotFound from '@/components/NotFound'
import { formatDate, getListing, quote, trip } from '@/data/listing'

export default function ListingPage() {
  const { id = '' } = useParams()
  const listing = getListing(id)
  if (!listing) return <NotFound />
  const q = quote(listing)

  return (
    <section className="space-y-4">
      <Link to="/" className="text-muted-foreground text-sm underline">Back to results</Link>
      <div className="bg-muted aspect-video rounded-md" role="img" aria-label={listing.imageAlt} />
      <div>
        <h1 className="text-xl font-semibold">{listing.title}</h1>
        <p className="text-muted-foreground text-sm">
          {listing.location} · {listing.bedrooms} bd · {listing.baths} ba · sleeps {listing.sleeps} · ★ {listing.rating} ({listing.reviewCount} reviews)
        </p>
      </div>
      <p className="text-sm">Placeholder description, amenities, photos and reviews go here.</p>
      <Card>
        <CardHeader>
          <CardTitle>{formatDate(trip.checkIn)} to {formatDate(trip.checkOut)} · {trip.guests} guests</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <PriceBreakdown q={q} />
          <Button asChild className="w-full">
            <Link to={`/checkout/${listing.id}`}>Reserve</Link>
          </Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Cancellation policy</CardTitle></CardHeader>
        <CardContent><RefundTimeline /></CardContent>
      </Card>
    </section>
  )
}
