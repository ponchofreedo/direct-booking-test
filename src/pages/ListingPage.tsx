import { useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BadgeCheck, BedDouble, CalendarCheck, ChevronDown, ChevronLeft, Heart, MapPin, Receipt, Share } from 'lucide-react'
import { Button } from '@/components/ui/button'
import NotFound from '@/components/NotFound'
import CancellationPolicy from '@/components/CancellationPolicy'
import Stars from '@/components/Stars'
import StaticMap from '@/components/StaticMap'
import ListingGallery from '@/components/listing/ListingGallery'
import BookingWidget, { MobileReserveBar } from '@/components/listing/BookingWidget'
import { getDetails } from '@/data/details'
import { formatDate, getListing, quote, type Listing } from '@/data/listing'
import { useTrip } from '@/data/trip-context'

/**
 * Listing detail ("before" screen). Structure follows evolve.com's listing page (Dec 9):
 * gallery, title block, description, sleeping, amenities, map, location, cancellation, reviews, questions.
 * Changes: a reassurance strip up top, total-first widget, refund date repeated in the widget.
 */
export default function ListingPage() {
  const { id = '' } = useParams()
  const listing = getListing(id)
  const [trip] = useTrip()
  if (!listing) return <NotFound />
  const q = quote(listing, trip)
  const d = getDetails(listing)
  const town = listing.location.split(',')[0]

  return (
    <div className="pb-16">
      <ListingGallery listing={listing} />

      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <Link to="/" className="text-link mt-6 inline-flex items-center gap-1 text-sm font-semibold">
          <ChevronLeft className="size-4" aria-hidden />
          View more {town} properties
        </Link>

        <div className="mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-16">
          <div className="min-w-0">
            {/* Title block */}
            <div className="flex items-start justify-between gap-4">
              <span className="bg-tag text-tag-foreground rounded-full px-3 py-1 text-xs font-bold tracking-wide uppercase">
                {listing.propertyType}
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm"><Heart aria-hidden /> Save</Button>
                <Button variant="outline" size="sm"><Share aria-hidden /> Share</Button>
              </div>
            </div>
            <h1 className="mt-4 text-3xl leading-tight md:text-4xl">{listing.title}</h1>
            <p className="mt-3 flex items-center gap-1 text-sm">
              <MapPin className="size-4" aria-hidden /> {listing.location}
            </p>
            <p className="mt-1 text-sm">
              Sleeps {listing.sleeps} · {listing.bedrooms} Bedrooms · {listing.baths} Bathrooms
            </p>
            {listing.reviewCount > 0 ? (
              <a href="#reviews" className="mt-2 inline-flex items-center gap-2 text-sm">
                <span className="font-bold">{listing.rating}</span>
                <Stars rating={listing.rating} />
                <span className="text-link font-semibold">{listing.reviewCount} reviews</span>
              </a>
            ) : (
              <p className="text-muted-foreground mt-2 text-sm">New listing, no reviews yet</p>
            )}

            {/* Phones: price summary inline (no CTA; the bottom bar has Reserve) */}
            <BookingWidget listing={listing} q={q} showCta={false} className="mt-6 lg:hidden" />

            <Section title="Description">
              <Description tagline={d.tagline} paragraphs={d.description} />
            </Section>

            {/* Reassurance strip, between Description and Sleeping */}
            <Section>
              <ul className="grid gap-3 sm:grid-cols-3">
                <Assurance icon={<CalendarCheck />} title={`Free cancellation until ${formatDate(q.fullRefundUntil)}`} body="Full refund if plans change." href="#cancellation" />
                <Assurance icon={<Receipt />} title="Price includes all fees" body="The total you see is the total you pay." />
                <Assurance icon={<BadgeCheck />} title="Book direct with Evolve" body="Best rates, flexible cancellations, vetted homes." />
              </ul>
            </Section>

            <Section title="Sleeping arrangements">
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {d.sleeping.map((b) => (
                  <li key={b.name} className="flex flex-col items-center gap-1 rounded-field border p-4 text-center">
                    <BedDouble className="text-teal-strong size-7" aria-hidden />
                    <span className="font-heading font-bold">{b.name}</span>
                    <span className="text-muted-foreground text-xs">{b.beds}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Amenities">
              <Amenities items={d.amenities} />
            </Section>

            <Section title="Map">
              <MiniMap listing={listing} />
              <h3 className="mt-6 text-lg">Location details</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {d.locationDetails.map((l) => <li key={l}>{l}</li>)}
              </ul>
            </Section>

            {/* Cancellation: same shared component as checkout and confirmation. Reached from the strip tile and the widget's "See policy" link */}
            <Section>
              <CancellationPolicy q={q} id="cancellation" />
              <p className="mt-4 text-sm">
                Check-in after <strong>{d.checkInTime}</strong> · Checkout by <strong>{d.checkOutTime}</strong>
              </p>
            </Section>

            <Section title="Reviews" id="reviews">
              {listing.reviewCount > 0 ? (
                <>
                  <p className="flex items-center gap-2">
                    <span className="font-heading text-xl font-bold">{listing.rating}</span>
                    <Stars rating={listing.rating} className="size-5" />
                    <span className="font-semibold">{listing.reviewCount} reviews</span>
                  </p>
                  <ul className="mt-4 divide-y">
                    {d.reviews.map((r) => (
                      <li key={r.author} className="py-5">
                        {r.title && <h3 className="text-lg">{r.title}</h3>}
                        <p className="mt-1 flex items-center gap-2 text-sm font-semibold">
                          {r.rating}/5 <Stars rating={r.rating} />
                        </p>
                        <p className="mt-2 text-sm">{r.body}</p>
                        <p className="mt-3 text-sm font-bold">{r.author}</p>
                        <p className="text-muted-foreground text-xs">Stayed {r.stayed}</p>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="text-sm">No reviews yet. This home is new to Evolve.</p>
              )}
            </Section>

            <Section>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl">Still have questions?</h2>
                  <p className="text-sm">Ask about the home before you book. Answers usually come within a day (assumption).</p>
                </div>
                <Button variant="outline" className="shrink-0">Ask a question</Button>
              </div>
            </Section>
          </div>

          {/* Desktop: sticky widget */}
          <aside className="hidden lg:block">
            <div className="sticky top-6">
              <BookingWidget listing={listing} q={q} />
            </div>
          </aside>
        </div>
      </div>

      <MobileReserveBar listing={listing} q={q} />
    </div>
  )
}

function Section({ title, id, children }: { title?: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6 border-t py-8 first-of-type:mt-8">
      {title && <h2 className="mb-4 text-2xl">{title}</h2>}
      {children}
    </section>
  )
}

function Assurance({ icon, title, body, href }: { icon: ReactNode; title: string; body: string; href?: string }) {
  const Tag = href ? 'a' : 'div'
  return (
    <li>
    <Tag href={href} className="group flex h-full gap-3 rounded-field border border-hairline p-3 hover:border-primary">
      <span className="bg-accent-teal text-teal-strong flex size-9 shrink-0 items-center justify-center rounded-full [&_svg]:size-5" aria-hidden>
        {icon}
      </span>
      <div className="text-sm">
        <p className="font-bold leading-snug">{title}</p>
        <p className="text-muted-foreground text-xs">{body}</p>
        {/* Span, not a nested link: the whole tile is the anchor */}
        {href && <span className="text-link mt-1 inline-block text-xs font-semibold underline-offset-2 group-hover:underline">See policy</span>}
      </div>
    </Tag>
    </li>
  )
}

function Description({ tagline, paragraphs }: { tagline: string; paragraphs: string[] }) {
  const [more, setMore] = useState(false)
  return (
    <div className="space-y-4 text-sm leading-relaxed md:text-base">
      <p className="font-semibold">{tagline}</p>
      {(more ? paragraphs : paragraphs.slice(0, 1)).map((p) => <p key={p}>{p}</p>)}
      {paragraphs.length > 1 && <ShowMore open={more} onClick={() => setMore(!more)} />}
    </div>
  )
}

function Amenities({ items }: { items: string[] }) {
  const [more, setMore] = useState(false)
  return (
    <>
      <ul className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 md:text-base">
        {(more ? items : items.slice(0, 10)).map((a) => <li key={a}>{a}</li>)}
      </ul>
      {items.length > 10 && <div className="mt-4"><ShowMore open={more} onClick={() => setMore(!more)} /></div>}
    </>
  )
}

function ShowMore({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="text-link inline-flex items-center gap-1 text-sm font-bold">
      {open ? 'Show less' : 'Show more'}
      <ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
    </button>
  )
}

function MiniMap({ listing }: { listing: Listing }) {
  return (
    <div className="relative h-72 overflow-hidden rounded-card border" aria-label="Map">
      <StaticMap />
      <MapPin
        aria-hidden
        className="fill-primary text-foreground absolute size-9 -translate-x-1/2 -translate-y-full"
        style={{ left: `${listing.mapPin.x}%`, top: `${listing.mapPin.y}%` }}
      />
    </div>
  )
}
