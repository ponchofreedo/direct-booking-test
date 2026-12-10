/**
 * MOCK listing content for the detail page: descriptions, amenities, sleeping arrangements,
 * location notes and sample reviews. All invented. No prices live here (prices come from quote()).
 * lakeside-cabin (the main flow) has hand-written content; other listings get simple generated content.
 */
import type { Bedroom, Listing, ListingDetails, Review } from './listing'

const CORE_AMENITIES = [
  'Self check-in', 'Free parking', 'Wireless internet (Wi-Fi)', 'Full kitchen', 'Washer and dryer',
  'Central heating', 'Fireplace', 'Smart TV', 'Dishwasher', 'Essentials (towels, linens, soap)',
  'Coffee maker', 'Pack-n-play', 'Outdoor grill', 'Board games',
]

const SAMPLE_REVIEWS: Review[] = [
  { title: 'Exactly as pictured', body: 'Clean, cozy and well stocked. Check-in was easy and the instructions were clear. We would stay again.', author: 'Priya', stayed: 'Oct 2026', rating: 5 },
  { body: 'Great spot for a long weekend. The kitchen had everything we needed, and the beds were comfortable.', author: 'Marcus', stayed: 'Sep 2026', rating: 5 },
  { body: 'Lovely home in a quiet area. The driveway is steep, so bring a car that handles hills in winter.', author: 'Hannah', stayed: 'Aug 2026', rating: 4 },
  { title: 'Perfect family trip', body: 'Plenty of room for the kids and the grown-ups. Easy drive into town for groceries and dinner.', author: 'Luis', stayed: 'Jul 2026', rating: 5 },
]

const BED_TYPES = ['King bed', 'Queen bed', 'Queen bed', 'Two twin beds', 'Bunk beds']

function generatedBedrooms(n: number): Bedroom[] {
  return Array.from({ length: n }, (_, i) => ({ name: `Bedroom ${i + 1}`, beds: BED_TYPES[i] ?? 'Queen bed' }))
}

const DETAILS: Record<string, Partial<ListingDetails>> = {
  'lakeside-cabin': {
    tagline: 'Private Dock | Hot Tub | Lake Views | Walk to the Village',
    description: [
      'Wake up to the water at this 3-bedroom, 2-bath cabin right on the shore of Lake Arrowhead. Morning coffee on the deck, afternoons out on the private dock, evenings in the hot tub under the pines.',
      'Inside, a stone fireplace anchors the open living room, and the updated kitchen has room for everyone to cook together. The village is a 10-minute walk for shops, dinner and the Saturday farmers market.',
      'Snow chains may be required on mountain roads from December to March. Check road conditions before you drive up.',
    ],
    amenities: ['Private dock', 'Hot tub', 'Lake view', 'Fireplace', ...CORE_AMENITIES.filter((a) => a !== 'Fireplace')],
    sleeping: [
      { name: 'Bedroom 1', beds: 'King bed' },
      { name: 'Bedroom 2', beds: 'Queen bed' },
      { name: 'Bedroom 3', beds: 'Two twin beds' },
    ],
    locationDetails: [
      '0.5 miles to Lake Arrowhead Village shops and restaurants',
      '2 miles to the Arrowhead Queen boat tours',
      '6 miles to Lake Gregory Regional Park',
      '25 miles to Snow Valley ski area',
      '30 miles to San Bernardino',
      '75 miles to Los Angeles International Airport (LAX)',
    ],
    reviews: [
      { title: 'Our new favorite lake house', body: 'The dock was the highlight. We swam, read and watched the sunset every evening. The cabin was spotless and warm.', author: 'Jenna', stayed: 'Oct 2026', rating: 5 },
      { body: 'Hot tub, fireplace, and a kitchen big enough for six of us to cook together. Check-in was simple with the door code.', author: 'David', stayed: 'Sep 2026', rating: 5 },
      { body: 'Beautiful setting and an easy walk to the village. The stairs down to the dock are steep, so take care with small kids.', author: 'Aisha', stayed: 'Aug 2026', rating: 4 },
      { title: 'Worth the drive', body: 'Quiet, cozy and exactly as described. Good Wi-Fi too, which mattered since one of us had to work a day.', author: 'Tom', stayed: 'Jul 2026', rating: 5 },
    ],
  },
}

export function getDetails(l: Listing): ListingDetails {
  const town = l.location.split(',')[0]
  const custom = DETAILS[l.id] ?? {}
  return {
    tagline: `${l.propertyType} | Sleeps ${l.sleeps} | Near ${town}`,
    description: [
      `A ${l.bedrooms}-bedroom, ${l.baths}-bath ${l.propertyType.toLowerCase()} in ${town}, with room for ${l.sleeps} guests. Spend the day outdoors in the San Bernardino Mountains, then come back to a warm, well-stocked home.`,
      'The kitchen is fully equipped, the beds are made up with fresh linens, and self check-in means you can arrive on your own schedule.',
    ],
    amenities: CORE_AMENITIES,
    sleeping: generatedBedrooms(l.bedrooms),
    locationDetails: [`Under 1 mile to ${town} shops and restaurants`, '5 to 15 miles to lakes and hiking trails', '30 to 45 miles to San Bernardino'],
    reviews: l.reviewCount > 0 ? SAMPLE_REVIEWS.slice(0, Math.min(3, l.reviewCount)) : [],
    checkInTime: '4:00 PM',
    checkOutTime: '10:00 AM',
    ...custom,
  }
}
