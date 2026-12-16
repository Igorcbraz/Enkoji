'use client'

import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

import { TrackedLink } from '@/components/ui/TrackedLink'
import { cn } from '@/lib/cn'

interface ZenActionButtonProps {
  href: string
  analyticsKey: string
  label: string
  sublabel?: string
  cursorLabel?: string
  icon?: ReactNode
  variant?: 'moss' | 'earth'
  className?: string
}

/**
 * Artisanal Zen invitation CTA with liquid ink-wave hover fill,
 * soft aura halo, and rotating circular medallion icon.
 */
export function ZenActionButton({
  href,
  analyticsKey,
  label,
  sublabel,
  cursorLabel,
  icon,
  variant = 'moss',
  className,
}: ZenActionButtonProps) {
  const isEarth = variant === 'earth'

  return (
    <TrackedLink
      href={href}
      analyticsKey={analyticsKey}
      data-cursor={cursorLabel}
      className={cn(
        'group relative inline-flex shrink-0 items-center gap-3 overflow-hidden rounded-full py-2 pr-2 pl-4 transition-all duration-500 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-4 sm:py-2.5 sm:pr-3 sm:pl-7',
        isEarth
          ? 'bg-earth-600 text-washi shadow-[0_18px_44px_rgba(104,86,78,0.24)] hover:shadow-[0_24px_54px_rgba(80,100,60,0.28)] focus-visible:outline-earth-600'
          : 'bg-moss-700 text-washi shadow-[0_18px_44px_rgba(53,68,39,0.24)] hover:shadow-[0_24px_54px_rgba(53,68,39,0.34)] focus-visible:outline-moss-600',
        className
      )}
    >
      {/* Rising organic liquid ink-wave layer on hover */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -bottom-16 left-1/2 h-40 w-[140%] -translate-x-1/2 scale-y-0 rounded-[50%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-125',
          isEarth ? 'bg-moss-700' : 'bg-earth-600'
        )}
      />

      {/* Subtle delicate inner sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-washi/20 ring-inset"
      />

      <span className="relative z-10 flex flex-col text-left leading-tight">
        <span className="text-[11px] font-medium tracking-[0.15em] whitespace-nowrap uppercase sm:text-xs sm:tracking-[0.18em]">
          {label}
        </span>
        {sublabel ? (
          <span className="mt-0.5 hidden text-[11px] font-light text-washi/75 sm:block">
            {sublabel}
          </span>
        ) : null}
      </span>

      <span
        aria-hidden="true"
        className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-washi/16 text-washi transition-all duration-500 group-hover:scale-105 group-hover:bg-washi group-hover:text-moss-800 sm:h-10 sm:w-10"
      >
        {icon ?? (
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </span>
    </TrackedLink>
  )
}
