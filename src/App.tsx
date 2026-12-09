import { Link, Route, Routes } from 'react-router-dom'
import SearchPage from '@/pages/SearchPage'
import ListingPage from '@/pages/ListingPage'
import CheckoutPage from '@/pages/CheckoutPage'
import ConfirmationPage from '@/pages/ConfirmationPage'
import { IS_MOCK } from '@/data/listing'

export default function App() {
  return (
    <div className="min-h-dvh">
      <header className="border-b">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link to="/" className="font-semibold">Evolve (prototype)</Link>
          {IS_MOCK && <span className="text-muted-foreground text-xs">Mock data</span>}
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-6">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/listing/:id" element={<ListingPage />} />
          <Route path="/checkout/:id" element={<CheckoutPage />} />
          <Route path="/confirmation/:id" element={<ConfirmationPage />} />
          <Route path="*" element={<p>Page not found. <Link className="underline" to="/">Back to search</Link></p>} />
        </Routes>
      </main>
    </div>
  )
}
