/**
 * MOCK DATA. Single source of truth for every listing, price, and policy in the prototype.
 * All numbers below are invented placeholders, not Evolve data. Every screen must read
 * prices from quote() so totals match everywhere. Never hard-code a price in a component.
 */

export const IS_MOCK = true

export type Fee = {
  id: string
  label: string
  /** One-line plain-language explanation shown in the fee disclosure. */
  explanation: string
  amount: number
}

export type RefundTier = {
  /** Date this tier ends, ISO yyyy-mm-dd (at `cutoffTime`, listing's time zone). */
  until: string
  refundPercent: number
  label: string
}

export type Review = { title?: string; body: string; author: string; stayed: string; rating: number }
export type Bedroom = { name: string; beds: string }

/** Long-form listing content for the detail page. MOCK copy. */
export type ListingDetails = {
  tagline: string
  description: string[]
  amenities: string[]
  sleeping: Bedroom[]
  locationDetails: string[]
  /** A few sample reviews (MOCK). reviewCount on the listing is the headline number. */
  reviews: Review[]
  checkInTime: string
  checkOutTime: string
}

export type ListingImage = { src: string; alt: string }

/**
 * MOCK imagery: free-license Unsplash photos, grouped per listing so each one looks distinct.
 * Not real Evolve properties. Served through Unsplash's photo endpoint (redirects to images.unsplash.com).
 */
const unsplash = (id: string, alt: string, w = 1200): ListingImage => ({
  src: `https://unsplash.com/photos/${id}/download?w=${w}`,
  alt,
})

export type Listing = {
  id: string
  title: string
  location: string
  sleeps: number
  bedrooms: number
  baths: number
  rating: number
  reviewCount: number
  nightlyRate: number
  fees: Fee[]
  taxRate: number
  imageAlt: string
  /** Property type tag shown on search cards. */
  propertyType: 'Cabin' | 'House' | 'Cottage' | 'Apartment'
  /** MOCK position on the static search map, in % of the panel. */
  mapPin: { x: number; y: number }
  /** 4 to 6 photos. images[0] is the cover used in search results. */
  images: ListingImage[]
}

export type Trip = { checkIn: string; checkOut: string; guests: number }

/** Mock trip the whole flow starts from. Guests can change it at checkout (see trip-context.tsx). */
export const trip: Trip = {
  checkIn: '2027-03-12',
  checkOut: '2027-03-16',
  guests: 4,
}

/** MOCK photo sets, reused across listings for now (layout first, real dummy data later). */
const lakeImages: ListingImage[] = [
  unsplash('zAjdgNXsMeg', 'Wooden boathouse on a lake below mountains'),
  unsplash('hUUIPXXMTeM', 'Wooden house by green trees and mountains'),
  unsplash('kP-LMhUp4Sw', 'Small cabin by a lake in autumn forest'),
  unsplash('7P8cTv2PQjY', 'Wooden house on the lake near trees'),
  unsplash('u2qlKEZRxBo', 'Wooden cabin near the lake'),
  unsplash('f60qQpYOHd4', 'Pine trees and lake view'),
]
const aframeImages: ListingImage[] = [
  unsplash('9-qFzV9a2Zc', 'A-frame cabin surrounded by trees'),
  unsplash('qHlUwZLS5F4', 'Triangle house between trees'),
  unsplash('-YpK33yZ3gQ', 'A-frame interior with living area and kitchen'),
  unsplash('oIx5RmkC9Ow', 'A-frame living room with forest view'),
  unsplash('KWuHXxOY_QA', 'Cabin in a snowy forest'),
]
const forestImages: ListingImage[] = [
  unsplash('zgn7gvDmUBg', 'Wooden house in the middle of a forest'),
  unsplash('sStahKEhT9w', 'Wooden house in the woods'),
  unsplash('nMxNu3z9otE', 'Wooden house with a glass front'),
  unsplash('f_6yPIgDxxs', 'Living room with a fireplace'),
  unsplash('STB9w0fjxxc', 'Small cabin in the forest'),
  unsplash('kIOMj6L7EAo', 'Aerial view of the cabin in the woods'),
]
/** Rotate a photo set so repeated sets don't open on the same cover. */
const rotate = (imgs: ListingImage[], n: number) => [...imgs.slice(n), ...imgs.slice(0, n)]

/**
 * Fee names mirror evolve.com's listing widget (Cleaning Fee, Guest Service Fee, Damage Protection).
 * Amounts and explanations are MOCK. Damage protection is a flat $45, as seen on evolve.com (Dec 9).
 */
const standardFees = (cleaning: number, service: number): Fee[] => [
  { id: 'cleaning', label: 'Cleaning fee', explanation: 'A one-time professional clean before you arrive. Set per home, not per night.', amount: cleaning },
  { id: 'service', label: 'Guest service fee', explanation: 'Covers secure payment processing and Evolve guest support during your stay.', amount: service },
  { id: 'damage', label: 'Damage protection', explanation: 'Covers accidental damage during your stay, so there is no separate security deposit.', amount: 45 },
]

/** One-line explanation for taxes, shown with the fee explanations. MOCK rate. */
export const TAX_EXPLANATION = 'State and local lodging taxes, collected for the county and paid on your behalf.'

// MOCK: every listing below is invented dummy data (titles, places, ratings, rates, fees).
export const listings: Listing[] = [
  {
    id: 'lakeside-cabin', title: 'Lakeside Cabin with Hot Tub and Private Dock', propertyType: 'Cabin',
    location: 'Lake Arrowhead, CA', sleeps: 6, bedrooms: 3, baths: 2, rating: 4.8, reviewCount: 124,
    nightlyRate: 245, fees: standardFees(150, 68), taxRate: 0.12, mapPin: { x: 46, y: 38 },
    imageAlt: 'Cabin by a lake', images: lakeImages,
  },
  {
    id: 'mountain-aframe', title: 'Cozy A-Frame Steps from the Ski Lifts', propertyType: 'Cabin',
    location: 'Big Bear Lake, CA', sleeps: 4, bedrooms: 2, baths: 1, rating: 4.6, reviewCount: 58,
    nightlyRate: 189, fees: standardFees(120, 52), taxRate: 0.12, mapPin: { x: 72, y: 46 },
    imageAlt: 'A-frame cabin', images: aframeImages,
  },
  {
    id: 'forest-retreat', title: 'Forest Retreat with Wraparound Deck', propertyType: 'House',
    location: 'Idyllwild, CA', sleeps: 8, bedrooms: 4, baths: 3, rating: 4.9, reviewCount: 211,
    nightlyRate: 310, fees: standardFees(200, 85), taxRate: 0.12, mapPin: { x: 62, y: 80 },
    imageAlt: 'House in the woods', images: forestImages,
  },
  {
    id: 'blue-jay-chalet', title: 'Blue Jay Chalet: Game Room and Fire Pit', propertyType: 'House',
    location: 'Blue Jay, CA', sleeps: 10, bedrooms: 4, baths: 2, rating: 4.7, reviewCount: 36,
    nightlyRate: 285, fees: standardFees(180, 74), taxRate: 0.12, mapPin: { x: 40, y: 30 },
    imageAlt: 'Wooden house in the woods', images: rotate(forestImages, 1),
  },
  {
    id: 'crestline-cottage', title: 'Quiet Crestline Cottage Near Lake Gregory', propertyType: 'Cottage',
    location: 'Crestline, CA', sleeps: 4, bedrooms: 2, baths: 1, rating: 4.5, reviewCount: 19,
    nightlyRate: 159, fees: standardFees(95, 44), taxRate: 0.12, mapPin: { x: 28, y: 26 },
    imageAlt: 'Cabin by a lake', images: rotate(lakeImages, 2),
  },
  {
    id: 'fawnskin-lodge', title: 'North Shore Lodge with Lake Views', propertyType: 'House',
    location: 'Fawnskin, CA', sleeps: 12, bedrooms: 5, baths: 3, rating: 0, reviewCount: 0,
    nightlyRate: 420, fees: standardFees(250, 112), taxRate: 0.12, mapPin: { x: 68, y: 34 },
    imageAlt: 'House by a lake', images: rotate(lakeImages, 3),
  },
  {
    id: 'running-springs-aframe', title: 'Modern A-Frame with Mountain Views', propertyType: 'Cabin',
    location: 'Running Springs, CA', sleeps: 6, bedrooms: 3, baths: 2, rating: 5, reviewCount: 8,
    nightlyRate: 229, fees: standardFees(140, 61), taxRate: 0.12, mapPin: { x: 55, y: 44 },
    imageAlt: 'A-frame cabin', images: rotate(aframeImages, 1),
  },
  {
    id: 'twin-peaks-studio', title: 'Treetop Studio for Two', propertyType: 'Apartment',
    location: 'Twin Peaks, CA', sleeps: 2, bedrooms: 1, baths: 1, rating: 4.4, reviewCount: 27,
    nightlyRate: 119, fees: standardFees(75, 33), taxRate: 0.12, mapPin: { x: 36, y: 40 },
    imageAlt: 'Small cabin in the forest', images: rotate(forestImages, 4),
  },
  {
    id: 'sugarloaf-cabin', title: 'Sugarloaf Cabin: Hot Tub Under the Pines', propertyType: 'Cabin',
    location: 'Sugarloaf, CA', sleeps: 6, bedrooms: 3, baths: 2, rating: 0, reviewCount: 0,
    nightlyRate: 199, fees: standardFees(130, 56), taxRate: 0.12, mapPin: { x: 84, y: 52 },
    imageAlt: 'Cabin in a snowy forest', images: rotate(aframeImages, 4),
  },
  {
    id: 'pine-cove-house', title: 'Family House Walkable to Town', propertyType: 'House',
    location: 'Pine Cove, CA', sleeps: 8, bedrooms: 3, baths: 2, rating: 4.8, reviewCount: 64,
    nightlyRate: 265, fees: standardFees(170, 72), taxRate: 0.12, mapPin: { x: 56, y: 72 },
    imageAlt: 'Wooden house with a glass front', images: rotate(forestImages, 2),
  },
]

export function addDays(iso: string, days: number): string {
  const d = new Date(iso + 'T12:00:00Z')
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

/** Refund cutoffs happen at this local time, in the listing's time zone (as on evolve.com). */
export const REFUND_CUTOFF_TIME = '3:00 PM'

/**
 * MOCK tiered refund policy keyed to check-in. Mirrors the pattern on an evolve.com listing (Dec 9):
 * 100% until 14 days before check-in, 50% until 7 days before, then no refund. Not Evolve's confirmed policy.
 */
export function refundPolicyFor(checkIn: string): RefundTier[] {
  return [
    { until: addDays(checkIn, -14), refundPercent: 100, label: 'Full refund' },
    { until: addDays(checkIn, -7), refundPercent: 50, label: '50% refund' },
    { until: checkIn, refundPercent: 0, label: 'No refund' },
  ]
}

/** Policy for the default mock trip. Prefer quote().refundTiers, which follows the guest's chosen dates. */
export const refundPolicy: RefundTier[] = refundPolicyFor(trip.checkIn)

/** Last day to cancel for a full refund. Also the day the balance is charged. */
export const fullRefundUntil = refundPolicy[0].until

/** MOCK share of the total charged at booking (evolve.com charged 30% on Dec 9: $231.95 of $773.16). */
export const DUE_TODAY_SHARE = 0.3

export function getListing(id: string): Listing | undefined {
  return listings.find((l) => l.id === id)
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  const ms = new Date(checkOut).getTime() - new Date(checkIn).getTime()
  return Math.round(ms / 86_400_000)
}

export type Quote = {
  /** The trip this quote is for (dates and guests the guest chose). */
  trip: Trip
  refundTiers: RefundTier[]
  /** Last day to cancel for a full refund (= balanceDueDate). */
  fullRefundUntil: string
  nights: number
  /** Average nightly rate across the stay (weekend nights cost more). */
  nightlyRate: number
  lodging: number
  fees: Fee[]
  feesTotal: number
  taxes: number
  /** Lodging + fees, before taxes (what evolve.com's search cards show today). */
  subtotalBeforeTaxes: number
  /** subtotalBeforeTaxes / nights: evolve.com's "Avg. / night". */
  avgNightlyBeforeTaxes: number
  total: number
  perNightAllIn: number
  /** Charged at booking. */
  dueToday: number
  /** Charged automatically on balanceDueDate (the last full-refund day). */
  dueLater: number
  balanceDueDate: string
}

/**
 * MOCK: Friday and Saturday nights cost 20% more (whole dollars). evolve.com shows per-night rates
 * that vary by date (Dec 9 breakdown: Fri $201, Sat $204); the 20% figure is invented.
 */
export const WEEKEND_PREMIUM = 0.2

/** Rate for the night starting on `iso`. */
export function nightRate(listing: Listing, iso: string): number {
  const day = new Date(iso + 'T12:00:00Z').getUTCDay()
  return day === 5 || day === 6 ? Math.round(listing.nightlyRate * (1 + WEEKEND_PREMIUM)) : listing.nightlyRate
}

/** The only place prices are calculated. Taxes apply to lodging + fees (mock assumption). */
export function quote(listing: Listing, t: Trip = trip): Quote {
  const nights = Math.max(1, nightsBetween(t.checkIn, t.checkOut))
  const refundTiers = refundPolicyFor(t.checkIn)
  let lodging = 0
  for (let i = 0; i < nights; i++) lodging += nightRate(listing, addDays(t.checkIn, i))
  const feesTotal = listing.fees.reduce((sum, f) => sum + f.amount, 0)
  const taxes = Math.round((lodging + feesTotal) * listing.taxRate * 100) / 100
  const total = Math.round((lodging + feesTotal + taxes) * 100) / 100
  const dueToday = Math.round(total * DUE_TODAY_SHARE * 100) / 100
  return {
    trip: t,
    refundTiers,
    fullRefundUntil: refundTiers[0].until,
    nights,
    nightlyRate: Math.round((lodging / nights) * 100) / 100,
    lodging,
    fees: listing.fees,
    feesTotal,
    taxes,
    subtotalBeforeTaxes: lodging + feesTotal,
    avgNightlyBeforeTaxes: Math.round((lodging + feesTotal) / nights),
    total,
    perNightAllIn: Math.round((total / nights) * 100) / 100,
    dueToday,
    dueLater: Math.round((total - dueToday) * 100) / 100,
    balanceDueDate: refundTiers[0].until,
  }
}

export function formatMoney(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

export function formatDate(iso: string): string {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

/** Short trip range for compact UI, e.g. "Mar 12 - 16". */
export function formatShortRange(checkIn: string, checkOut: string): string {
  const a = new Date(checkIn + 'T12:00:00')
  const b = new Date(checkOut + 'T12:00:00')
  const month = (d: Date) => d.toLocaleDateString('en-US', { month: 'short' })
  const end = a.getMonth() === b.getMonth() ? String(b.getDate()) : `${month(b)} ${b.getDate()}`
  return `${month(a)} ${a.getDate()} - ${end}`
}

/** Whole-dollar money for compact UI like map pins and card prices. */
export function formatMoneyWhole(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}
