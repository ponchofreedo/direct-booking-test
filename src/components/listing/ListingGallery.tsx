import { useEffect, useState } from 'react'
import { Camera, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Listing } from '@/data/listing'

/**
 * Hero gallery modeled on evolve.com: on desktop a full-bleed mosaic (large left, two stacked,
 * tall right) with a "View all" pill; on phones a swipeable strip with a counter.
 * Either opens a full-screen photo grid.
 */
export default function ListingGallery({ listing }: { listing: Listing }) {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const imgs = listing.images
  const count = imgs.length

  return (
    <>
      {/* Phones: swipeable strip */}
      <div className="relative md:hidden">
        <div
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]"
          onScroll={(e) => {
            const el = e.currentTarget
            setIndex(Math.round(el.scrollLeft / el.clientWidth))
          }}
        >
          {imgs.map((img, i) => (
            <button key={img.src} type="button" onClick={() => setOpen(true)} className="bg-muted aspect-[4/3] w-full shrink-0 snap-center">
              <img src={img.src} alt={img.alt} loading={i === 0 ? 'eager' : 'lazy'} className="size-full object-cover" />
            </button>
          ))}
        </div>
        <span className="bg-foreground/80 text-background absolute right-4 bottom-4 rounded-full px-3 py-1 text-xs font-semibold">
          {index + 1} / {count}
        </span>
      </div>

      {/* Desktop: mosaic */}
      <div className="relative hidden h-[28rem] grid-cols-[2fr_1fr_1.4fr] grid-rows-2 gap-1 md:grid">
        {imgs.slice(0, 4).map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpen(true)}
            className={cn(
              'bg-muted overflow-hidden',
              i === 0 && 'col-start-1 row-span-2 row-start-1',
              i === 1 && 'col-start-2 row-start-1',
              i === 2 && 'col-start-2 row-start-2',
              i === 3 && 'col-start-3 row-span-2 row-start-1',
            )}
          >
            <img src={img.src} alt={img.alt} loading={i === 0 ? 'eager' : 'lazy'} className="size-full object-cover transition-transform hover:scale-[1.02]" />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="bg-foreground text-background absolute right-6 bottom-6 flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold shadow-md"
        >
          <Camera className="size-4" aria-hidden />
          View all {count} photos
        </button>
      </div>

      {open && <GalleryModal listing={listing} onClose={() => setOpen(false)} />}
    </>
  )
}

function GalleryModal({ listing, onClose }: { listing: Listing; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div role="dialog" aria-modal="true" aria-label={`Photos of ${listing.title}`} className="bg-background fixed inset-0 z-50 overflow-y-auto">
      <div className="mx-auto max-w-5xl px-4 py-6 md:py-10">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 className="text-xl md:text-2xl">
            {listing.images.length} Photos · {listing.title}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close photos" className="hover:bg-muted rounded-full p-2">
            <X className="size-6" />
          </button>
        </div>
        {/* Alternating rows of 2 then 3, like evolve.com's photo grid */}
        <div className="grid grid-cols-6 gap-3">
          {listing.images.map((img, i) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className={cn('bg-muted w-full rounded-field object-cover', i % 5 < 2 ? 'col-span-6 aspect-[3/2] sm:col-span-3' : 'col-span-6 aspect-[3/2] sm:col-span-2')}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
