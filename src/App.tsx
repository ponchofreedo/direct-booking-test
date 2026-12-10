import { Link, Route, Routes, useLocation } from 'react-router-dom'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import SearchPage from '@/pages/SearchPage'
import ListingPage from '@/pages/ListingPage'
import CheckoutPage from '@/pages/CheckoutPage'
import ConfirmationPage from '@/pages/ConfirmationPage'
import { cn } from '@/lib/utils'

export default function App() {
  // Flow pages manage their own width (gallery, two-column checkout); only fallbacks use the narrow column.
  const { pathname } = useLocation()
  const fullWidth = pathname === '/' || ['/listing/', '/checkout/', '/confirmation/'].some((p) => pathname.startsWith(p))

  return (
    <div className="min-h-dvh">
      <SiteHeader />
      <main className={cn(!fullWidth && 'mx-auto max-w-3xl px-4 py-6')}>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/listing/:id" element={<ListingPage />} />
          <Route path="/checkout/:id" element={<CheckoutPage />} />
          <Route path="/confirmation/:id" element={<ConfirmationPage />} />
          <Route path="*" element={<p>Page not found. <Link className="underline" to="/">Back to search</Link></p>} />
        </Routes>
      </main>
      {/* Demo footer on search, listing and confirmation (not checkout). Extra bottom padding on the listing clears the phone Reserve bar. */}
      {(pathname === '/' || pathname.startsWith('/listing/') || pathname.startsWith('/confirmation/')) && (
        <SiteFooter className={pathname.startsWith('/listing/') ? 'pb-24 lg:pb-0' : ''} />
      )}
    </div>
  )
}
