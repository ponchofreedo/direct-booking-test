import { useState } from 'react'
import { useTrip } from '@/data/trip-context'
import { Link } from 'react-router-dom'
import { ChevronDown, Heart, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import StaticMap from '@/components/StaticMap'
import { formatMoneyWhole, listings, quote, type Listing } from '@/data/listing'

/**
 * Search results, a light replica of evolve.com's results page (Dec 9 capture):
 * filter band, horizontal result cards, sticky map. Price format copies evolve.com today
 * (avg/night + total before taxes) so the before/after on price trust is visible.
 */

const FILTERS = ['Beds and Bath', 'Price', 'Property Type', 'Amenities', 'More Filters']

export default function SearchPage() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [trip] = useTrip()

  return (
    <div>
      {/* Filter band (visual only) */}
      <div className="bg-background flex gap-2 overflow-x-auto border-b px-4 py-4 lg:px-6">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className="border-input bg-background flex h-10 shrink-0 items-center gap-6 rounded-control border px-4 text-sm font-medium"
          >
            {f}
            <ChevronDown className="size-4" aria-hidden />
          </button>
        ))}
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_36%]">
        {/* Results list */}
        <section className="space-y-5 px-4 py-4 lg:px-6" aria-label="Search results">
          <p className="text-sm">
            <span className="font-bold">1 - {listings.length}</span> of {listings.length} properties
          </p>
          {listings.map((l) => (
            <ResultCard key={l.id} listing={l} onHover={setActiveId} />
          ))}
        </section>

        {/* Static map placeholder with price pins */}
        <aside className="hidden lg:block">
          <div className="sticky top-0 h-dvh overflow-hidden border-l" aria-label="Map">
            <StaticMap />
            {listings.map((l) => {
              const q = quote(l, trip)
              const active = activeId === l.id
              return (
                <Link
                  key={l.id}
                  to={`/listing/${l.id}`}
                  onMouseEnter={() => setActiveId(l.id)}
                  onMouseLeave={() => setActiveId(null)}
                  style={{ left: `${l.mapPin.x}%`, top: `${l.mapPin.y}%` }}
                  className={cn(
                    'absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-sm font-bold shadow-md transition-transform',
                    active ? 'bg-primary text-primary-foreground z-10 scale-110' : 'bg-background text-foreground',
                  )}
                >
                  {formatMoneyWhole(q.avgNightlyBeforeTaxes)}
                </Link>
              )
            })}
          </div>
        </aside>
      </div>
    </div>
  )
}

function ResultCard({ listing: l, onHover }: { listing: Listing; onHover: (id: string | null) => void }) {
  const [trip] = useTrip()
  const q = quote(l, trip)
  const photoCount = Math.min(l.images.length, 5)

  return (
    <Link
      to={`/listing/${l.id}`}
      onMouseEnter={() => onHover(l.id)}
      onMouseLeave={() => onHover(null)}
      className="bg-card group flex flex-col overflow-hidden rounded-card border border-hairline shadow-md transition-shadow hover:shadow-lg md:flex-row"
    >
      {/* Photo with carousel dots (static) */}
      <div className="bg-muted relative aspect-[3/2] md:aspect-auto md:w-[34%] md:shrink-0">
        <img src={l.images[0].src} alt={l.images[0].alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2" aria-hidden>
          {Array.from({ length: photoCount }, (_, i) => (
            <span key={i} className={cn('size-2 rounded-full', i === 0 ? 'bg-white' : 'bg-white/60')} />
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="relative flex flex-1 flex-col gap-1 p-5 md:min-h-52">
        <span className="bg-tag text-tag-foreground self-start rounded-full px-2 py-0.5 text-xs font-bold tracking-wide uppercase">
          {l.propertyType}
        </span>
        <Heart className="absolute top-5 right-5 size-6" aria-label="Save to favorites" />
        <h2 className="mt-2 pr-8 text-lg leading-snug">{l.title}</h2>
        <p className="text-sm">{l.location}</p>
        <p className="text-sm">
          Sleeps {l.sleeps} · {l.bedrooms} Bedroom{l.bedrooms > 1 ? 's' : ''} · {l.baths} Bathroom{l.baths > 1 ? 's' : ''}
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <div>
            <p className="font-heading text-lg font-bold">
              {formatMoneyWhole(q.avgNightlyBeforeTaxes)} Avg. / night
            </p>
            <p className="text-xs font-medium">{formatMoneyWhole(q.subtotalBeforeTaxes)} Total before taxes</p>
          </div>
          {l.reviewCount > 0 && (
            <p className="flex items-center gap-1 text-sm">
              <span className="font-semibold">{l.rating}</span>
              <Star className="fill-rating text-rating size-4" aria-hidden />
              <span className="text-muted-foreground">({l.reviewCount})</span>
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}
