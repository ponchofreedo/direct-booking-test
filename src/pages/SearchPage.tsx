import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDate, formatMoney, listings, quote, trip } from '@/data/listing'

export default function SearchPage() {
  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Search results</h1>
        <p className="text-muted-foreground text-sm">
          {formatDate(trip.checkIn)} to {formatDate(trip.checkOut)} · {trip.guests} guests
        </p>
      </div>
      {listings.map((l) => {
        const q = quote(l)
        return (
          <Link key={l.id} to={`/listing/${l.id}`} className="block">
            <Card>
              <div className="bg-muted mx-5 aspect-video rounded-md" role="img" aria-label={l.imageAlt} />
              <CardHeader>
                <CardTitle>{l.title}</CardTitle>
                <CardDescription>
                  {l.location} · {l.bedrooms} bd · sleeps {l.sleeps} · ★ {l.rating} ({l.reviewCount})
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm">
                <span className="font-semibold">{formatMoney(q.total)} total</span>
                <span className="text-muted-foreground"> · {q.nights} nights, includes fees and taxes</span>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </section>
  )
}
