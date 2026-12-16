'use client'

import { sendGAEvent } from '@next/third-parties/google'

export function trackEvent(action: string, label: string, category = 'Landing') {
  if (typeof window === 'undefined') return
  if (!process.env.NEXT_PUBLIC_GA_TRACKING_ID) return

  sendGAEvent('event', action, {
    event_category: category,
    event_label: label,
  })
}
