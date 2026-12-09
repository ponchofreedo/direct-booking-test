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
  /** Last date (inclusive) this tier applies, ISO yyyy-mm-dd. */
  until: string
  refundPercent: number
  label: string
}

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
}

/** Mock trip the whole flow is built around. */
export const trip = {
  checkIn: '2027-03-12',
  checkOut: '2027-03-16',
  guests: 4,
}

export const listings: Listing[] = [
  {
    id: 'lakeside-cabin',
    title: 'Lakeside Cabin with Hot Tub (MOCK)',
    location: 'Lake Arrowhead, CA',
    sleeps: 6,
    bedrooms: 3,
    baths: 2,
    rating: 4.8,
    reviewCount: 124,
    nightlyRate: 245,
    fees: [
      { id: 'cleaning', label: 'Cleaning fee', explanation: 'One-time cost for a professional clean before you arrive.', amount: 150 },
      { id: 'service', label: 'Booking fee', explanation: 'Covers payment processing and 24/7 guest support.', amount: 68 },
    ],
    taxRate: 0.12,
    imageAlt: 'Placeholder photo of a cabin by a lake',
  },
  {
    id: 'mountain-aframe',
    title: 'Mountain A-Frame (MOCK)',
    location: 'Big Bear Lake, CA',
    sleeps: 4,
    bedrooms: 2,
    baths: 1,
    rating: 4.6,
    reviewCount: 58,
    nightlyRate: 189,
    fees: [
      { id: 'cleaning', label: 'Cleaning fee', explanation: 'One-time cost for a professional clean before you arrive.', amount: 120 },
      { id: 'service', label: 'Booking fee', explanation: 'Covers payment processing and 24/7 guest support.', amount: 52 },
    ],
    taxRate: 0.12,
    imageAlt: 'Placeholder photo of an A-frame cabin',
  },
  {
    id: 'forest-retreat',
    title: 'Forest Retreat (MOCK)',
    location: 'Idyllwild, CA',
    sleeps: 8,
    bedrooms: 4,
    baths: 3,
    rating: 4.9,
    reviewCount: 211,
    nightlyRate: 310,
    fees: [
      { id: 'cleaning', label: 'Cleaning fee', explanation: 'One-time cost for a professional clean before you arrive.', amount: 200 },
      { id: 'service', label: 'Booking fee', explanation: 'Covers payment processing and 24/7 guest support.', amount: 85 },
    ],
    taxRate: 0.12,
    imageAlt: 'Placeholder photo of a house in the woods',
  },
]

/** MOCK tiered refund policy, keyed to check-in. Placeholder terms, not Evolve's real policy. */
export const refundPolicy: RefundTier[] = [
  { until: '2027-02-10', refundPercent: 100, label: 'Full refund' },
  { until: '2027-02-26', refundPercent: 50, label: '50% refund' },
  { until: '2027-03-12', refundPercent: 0, label: 'No refund' },
]

export function getListing(id: string): Listing | undefined {
  return listings.find((l) => l.id === id)
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  const ms = new Date(checkOut).getTime() - new Date(checkIn).getTime()
  return Math.round(ms / 86_400_000)
}

export type Quote = {
  nights: number
  nightlyRate: number
  lodging: number
  fees: Fee[]
  feesTotal: number
  taxes: number
  total: number
  perNightAllIn: number
}

/** The only place prices are calculated. Taxes apply to lodging + fees (mock assumption). */
export function quote(listing: Listing, checkIn = trip.checkIn, checkOut = trip.checkOut): Quote {
  const nights = nightsBetween(checkIn, checkOut)
  const lodging = listing.nightlyRate * nights
  const feesTotal = listing.fees.reduce((sum, f) => sum + f.amount, 0)
  const taxes = Math.round((lodging + feesTotal) * listing.taxRate * 100) / 100
  const total = lodging + feesTotal + taxes
  return {
    nights,
    nightlyRate: listing.nightlyRate,
    lodging,
    fees: listing.fees,
    feesTotal,
    taxes,
    total,
    perNightAllIn: Math.round((total / nights) * 100) / 100,
  }
}

export function formatMoney(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}

export function formatDate(iso: string): string {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
