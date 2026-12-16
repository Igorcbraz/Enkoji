'use client'

import { MapPin, Minimize2 } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useState } from 'react'

import { SITE } from '@/data/site'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/cn'

interface AddressMapProps {
  className?: string
}

/**
 * Fixed-height organic Location Sanctuary (zero height jump when opening/closing the live map)
 * with smooth AnimatePresence dissolve transition.
 */
export function AddressMap({ className }: AddressMapProps) {
  const { dict } = useI18n()
  const [mapLoaded, setMapLoaded] = useState(false)

  return (
    <div
      className={cn(
        'relative h-[360px] overflow-hidden rounded-[2.25rem] bg-washi-sage/65 shadow-[0_20px_54px_rgba(42,55,31,0.08)] backdrop-blur-md sm:h-[400px]',
        className
      )}
    >
      <AnimatePresence mode="wait">
        {mapLoaded ? (
          <m.div
            key="interactive-map"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full w-full"
          >
            <iframe
              title={dict.community.map.iframeTitle}
              src={SITE.googleMapsEmbedUrl}
              className="h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <button
              type="button"
              onClick={() => setMapLoaded(false)}
              className="absolute top-4 right-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-washi/92 px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-moss-800 uppercase shadow-lg backdrop-blur-md transition hover:bg-washi"
            >
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dict.community.map.collapseMap}</span>
            </button>
          </m.div>
        ) : (
          <m.div
            key="garden-facade"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex h-full w-full flex-col items-center justify-center gap-5 px-8 text-center"
          >
            {/* Rich Zen rock-garden topographical ripples & contour arcs */}
            <svg
              viewBox="0 0 640 360"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25 text-moss-600"
            >
              <circle cx="320" cy="180" r="64" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle
                cx="320"
                cy="180"
                r="116"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <circle
                cx="320"
                cy="180"
                r="168"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
              />
              <circle
                cx="320"
                cy="180"
                r="224"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
                strokeDasharray="2 10"
              />
              <path
                d="M20 295C150 250 250 320 380 265C490 218 565 255 625 235"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>

            <span className="relative z-10 flex h-13 w-13 items-center justify-center rounded-full bg-moss-600/12 text-moss-700">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>

            <div className="relative z-10 space-y-2">
              <p className="text-[11px] font-medium tracking-[0.22em] text-moss-600 uppercase">
                {dict.community.map.eyebrow}
              </p>
              <h3 className="font-display text-3xl font-light text-moss-900 sm:text-4xl">
                {SITE.address.street}
              </h3>
              <p className="text-xs tracking-[0.14em] text-ink-muted uppercase">
                {SITE.address.city}, {SITE.address.region} · {SITE.coordinatesDisplay}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMapLoaded(true)}
              data-cursor={dict.community.map.cursorMap}
              className="relative z-10 mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full bg-washi/85 px-6 py-2.5 text-xs font-medium tracking-[0.18em] text-moss-800 uppercase shadow-xs transition duration-300 hover:-translate-y-0.5 hover:bg-moss-700 hover:text-washi focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss-600"
            >
              <span>{dict.community.map.openMap}</span>
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
