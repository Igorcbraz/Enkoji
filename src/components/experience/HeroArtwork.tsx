'use client'

import { m } from 'motion/react'
import Image from 'next/image'
import { type PointerEvent, useState } from 'react'

import templeTwilight from '@/assets/images/carrousel1.jpg'
import { useI18n } from '@/i18n'

/**
 * Artisanal Japanese painted-canvas presentation for the Hero temple artwork:
 * - Organic brush-stroked SVG clipPath mask (hand-painted edge on Washi)
 * - Unrolling brush-paint entrance reveal
 * - Gentle 3D tilt following cursor
 * - Clean top edge (no upper strip), keeping the elegant lower silk bar & caption
 */
export function HeroArtwork() {
  const { dict } = useI18n()
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    setTilt({ x: -ny * 4.5, y: nx * 5.5 })
  }

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-xl py-4"
    >
      {/* Hidden SVG organic brush-stroke clipPath definition */}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <clipPath id="enkoji-painted-canvas" clipPathUnits="objectBoundingBox">
            <path d="M0.04,0.08 C0.18,0.01 0.44,0.03 0.68,0.01 C0.84,0.00 0.95,0.03 0.98,0.12 C1.00,0.28 0.98,0.58 0.99,0.82 C0.99,0.94 0.93,0.99 0.80,0.98 C0.56,0.97 0.30,1.00 0.11,0.97 C0.03,0.95 0.01,0.88 0.02,0.74 C0.03,0.52 0.00,0.24 0.04,0.08 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Concentric Zen rock-garden rings behind artwork */}
      <svg
        viewBox="0 0 420 340"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-8 h-[118%] w-[118%] opacity-25 text-moss-600"
      >
        <ellipse
          cx="225"
          cy="170"
          rx="178"
          ry="136"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 9"
        />
        <ellipse cx="225" cy="170" rx="154" ry="116" stroke="currentColor" strokeWidth="0.7" />
      </svg>

      {/* 3D Tilted Painted Canvas Stage */}
      <div
        style={{
          transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative"
      >
        {/* Offset warm Hinoki Washi under-canvas shadow layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-x-4 translate-y-4 bg-linear-to-br from-earth-300/45 via-moss-200/35 to-washi-warm/50 blur-[1px]"
          style={{ clipPath: 'url(#enkoji-painted-canvas)' }}
        />

        {/* Main Brush-Painted Image — immediately visible on SSR for fast LCP, gentle scale settle */}
        <m.div
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <div
            style={{ clipPath: 'url(#enkoji-painted-canvas)' }}
            className="relative aspect-[16/11] w-full overflow-hidden bg-washi-warm shadow-[0_32px_75px_rgba(42,55,31,0.18)]"
          >
            <Image
              src={templeTwilight}
              alt={dict.hero.artworkAlt}
              priority
              fetchPriority="high"
              placeholder="blur"
              sizes="(max-width: 1024px) 92vw, 40vw"
              className="h-full w-full scale-[1.03] object-cover transition-transform duration-1000 ease-out hover:scale-[1.07]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_92%_86%_at_50%_48%,transparent_64%,rgba(245,242,234,0.42)_100%)]"
            />
          </div>
        </m.div>

        {/* Bottom hanging scroll dowel accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-12 -bottom-2.5 left-12 z-20 flex items-center justify-between"
        >
          <span className="h-2 w-2 rounded-full bg-earth-500/70" />
          <span className="h-[2px] grow bg-linear-to-r from-earth-500/50 via-moss-500/30 to-earth-500/50" />
          <span className="h-2 w-2 rounded-full bg-earth-500/70" />
        </div>

        {/* Delicate Sumi-e Pine/Leaf Branch overlapping the upper-right edge */}
        <svg
          viewBox="0 0 180 120"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-5 -right-4 z-30 h-24 w-36 text-moss-800/45 sm:h-28 sm:w-44"
        >
          <path
            d="M172 12C132 24 98 44 64 78"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M126 30C114 48 104 62 96 74"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <ellipse
            cx="62"
            cy="80"
            rx="14"
            ry="4"
            transform="rotate(-38 62 80)"
            fill="currentColor"
          />
          <ellipse
            cx="94"
            cy="76"
            rx="12"
            ry="3.6"
            transform="rotate(-55 94 76)"
            fill="currentColor"
          />
          <ellipse
            cx="114"
            cy="24"
            rx="13"
            ry="3.8"
            transform="rotate(-14 114 24)"
            fill="currentColor"
          />
          <ellipse
            cx="86"
            cy="52"
            rx="11"
            ry="3.2"
            transform="rotate(-28 86 52)"
            fill="currentColor"
          />
        </svg>

        {/* Lower artisan caption */}
        <div className="mt-5 flex items-center justify-between px-3 text-[11px] tracking-[0.18em] text-ink-muted uppercase">
          <span>{dict.hero.artworkCaptionLeft}</span>
          <span className="font-display text-sm tracking-normal italic text-moss-700 normal-case">
            {dict.hero.artworkCaptionRight}
          </span>
        </div>
      </div>
    </div>
  )
}
