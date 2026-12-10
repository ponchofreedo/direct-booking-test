import { Link, useLocation } from 'react-router-dom'
import { CalendarDays, ChevronDown, CircleUserRound, MapPin, X } from 'lucide-react'
import { formatShortRange } from '@/data/listing'
import { useTrip } from '@/data/trip-context'

/** Evolve-style header. The compact search bar shows on the results page only and is visual (not wired). */
export default function SiteHeader() {
  const { pathname } = useLocation()
  const onSearch = pathname === '/'
  const [trip] = useTrip()

  return (
    <header className="bg-background border-b">
      <div className="flex flex-wrap items-center gap-4 px-4 py-3 lg:px-6">
        <Link to="/" className="font-heading text-teal-strong text-3xl font-extrabold tracking-tight">
          evolve
        </Link>

        {onSearch && (
          <div className="order-last flex w-full gap-2 md:order-none md:w-auto">
            <div className="border-input flex h-10 min-w-0 flex-1 items-center gap-2 rounded-field border px-3 text-sm md:w-72 md:flex-none">
              <MapPin className="size-4 shrink-0" aria-hidden />
              <span className="truncate">Lake Arrowhead area, CA</span>
              <X className="text-muted-foreground ml-auto size-4 shrink-0" aria-hidden />
            </div>
            <div className="border-input flex h-10 shrink-0 items-center gap-2 rounded-field border px-3 text-sm">
              <CalendarDays className="size-4" aria-hidden />
              {formatShortRange(trip.checkIn, trip.checkOut)}
            </div>
            <div className="border-input hidden h-10 shrink-0 items-center gap-2 rounded-field border px-3 text-sm sm:flex">
              <CircleUserRound className="size-4" aria-hidden />
              Guests ({trip.guests})
              <ChevronDown className="size-4" aria-hidden />
            </div>
          </div>
        )}

        <nav className="ml-auto flex items-center gap-5 text-sm font-semibold">
          <span className="hidden lg:inline">Become an Owner</span>
          <span className="hidden lg:inline">Help</span>
          <span className="hidden sm:inline">Favorites</span>
          <span>Login</span>
        </nav>
      </div>
    </header>
  )
}
