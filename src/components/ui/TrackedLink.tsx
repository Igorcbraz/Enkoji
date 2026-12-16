'use client'

import type { AnchorHTMLAttributes, ReactNode } from 'react'

import { trackEvent } from '@/lib/analytics'

interface TrackedLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  analyticsKey: string
  analyticsAction?: string
  children: ReactNode
}

export function TrackedLink({
  href,
  analyticsKey,
  analyticsAction = 'click',
  children,
  onClick,
  target = '_blank',
  rel = 'noopener noreferrer',
  ...rest
}: TrackedLinkProps) {
  const isMailto = href.startsWith('mailto:')

  return (
    <a
      href={href}
      target={isMailto ? undefined : target}
      rel={isMailto ? undefined : rel}
      onClick={(event) => {
        trackEvent(analyticsAction, analyticsKey)
        onClick?.(event)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
