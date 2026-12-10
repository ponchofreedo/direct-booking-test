import { Link } from 'react-router-dom'

/**
 * Evolve-style footer for the demo (layout copied from evolve.com, Dec 9). Links are placeholders.
 * Shown on search, listing and confirmation; checkout stays footer-free to keep the guest focused.
 */
const COLUMNS: { title: string; links: string[] }[] = [
  { title: 'For owners', links: ['Owner Services', 'Start Your Business', 'Manage Your Rental', 'Grow Your Portfolio', 'Case Studies', 'Owner Login'] },
  { title: 'For guests', links: ['Explore Vacation Rentals', 'Our Rest Easy Promise', 'Guest Login'] },
  { title: 'Company', links: ['Our Story', 'Social Responsibility', 'Our People', 'Newsroom', 'Careers', 'Partner With Us', 'Partner Login'] },
  { title: 'Help', links: ['Support & Contact', 'Tips & Articles'] },
]
const LEGAL = ['Sitemap', 'Terms of Use', 'Privacy Policy', 'Do Not Sell My Personal Information', 'Cookie Settings']

export default function SiteFooter({ className = '' }: { className?: string }) {
  return (
    <footer className={`bg-foreground text-background ${className}`}>
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-10 lg:px-6">
        <Link to="/" className="font-heading text-3xl font-extrabold tracking-tight">evolve</Link>
        <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h2 className="font-sans text-base font-bold tracking-wide uppercase">{c.title}</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {c.links.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()} className="hover:underline">{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-background/15 border-t">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-10 text-sm lg:px-6">
          <p>© Evolve Vacation Rental. All Rights Reserved.</p>
          <p className="text-background/60 text-xs">Prototype · sample data</p>
          <ul className="space-y-2">
            {LEGAL.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()} className="hover:underline">{l}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  )
}
