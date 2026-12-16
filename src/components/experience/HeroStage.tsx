'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

import { StageBoundary } from './StageBoundary'

const EnsoCanvas = dynamic(() => import('./EnsoCanvas').then((mod) => mod.EnsoCanvas), {
  ssr: false,
})

function EnsoStaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,black_72%,transparent_100%)]"
    >
      <svg
        viewBox="0 0 400 400"
        className="absolute top-1/2 right-[-6%] h-[500px] w-[500px] -translate-y-1/2 opacity-20 lg:right-[7%] lg:h-[620px] lg:w-[620px]"
      >
        <path
          d="M 296 112 A 136 136 0 1 0 328 236"
          fill="none"
          stroke="currentColor"
          strokeWidth="13"
          strokeLinecap="round"
          className="text-moss-600"
        />
      </svg>
    </div>
  )
}

export function HeroStage() {
  const [hydrated, setHydrated] = useState(false)

  // Defer WebGL initialization until after LCP & initial paint settle so TBT stays near 0ms
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setHydrated(true), { timeout: 1400 })
      return () => win.cancelIdleCallback?.(id)
    }

    const timer = window.setTimeout(() => setHydrated(true), 900)
    return () => window.clearTimeout(timer)
  }, [])

  if (!hydrated) {
    return <EnsoStaticFallback />
  }

  return (
    <StageBoundary
      className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,black_0%,black_74%,transparent_100%)]"
      fallback={<EnsoStaticFallback />}
    >
      {({ isInView, deviceTier, maxDpr }) => (
        <EnsoCanvas isInView={isInView} deviceTier={deviceTier} maxDpr={maxDpr} />
      )}
    </StageBoundary>
  )
}
