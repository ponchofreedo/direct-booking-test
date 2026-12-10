import { Star } from 'lucide-react'

/** Five rating stars (sun token, icons only). */
export default function Stars({ rating, className = 'size-4' }: { rating: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} aria-hidden className={`${className} text-rating ${i <= Math.round(rating) ? 'fill-rating' : ''}`} />
      ))}
    </span>
  )
}
