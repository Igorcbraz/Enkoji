'use client'

import { useSyncExternalStore } from 'react'

import { useI18n } from '@/i18n'

type StatusKind = 'default' | 'open' | 'closed'

function getCurrentStatusKind(): StatusKind {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    })

    const parts = formatter.formatToParts(new Date())
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? ''
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? -1)
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
    const totalMinutes = hour * 60 + minute

    const openStart = 9 * 60
    let openEnd = 14 * 60
    if (weekday === 'Sat') openEnd = 12 * 60
    if (weekday === 'Sun') openEnd = 13 * 60

    return totalMinutes >= openStart && totalMinutes < openEnd ? 'open' : 'closed'
  } catch {
    return 'default'
  }
}

let cachedKind: StatusKind | null = null

function getClientSnapshot(): StatusKind {
  if (!cachedKind) {
    cachedKind = getCurrentStatusKind()
  }
  return cachedKind
}

function subscribe(callback: () => void) {
  const id = window.setInterval(() => {
    cachedKind = getCurrentStatusKind()
    callback()
  }, 60000)

  return () => window.clearInterval(id)
}

export function TempleStatusBadge() {
  const { dict } = useI18n()
  const kind = useSyncExternalStore(subscribe, getClientSnapshot, () => 'default')
  const isOpen = kind === 'open'
  const label =
    kind === 'open'
      ? dict.status.openNow
      : kind === 'closed'
        ? dict.status.closedNow
        : dict.status.defaultTimezone

  return (
    <div className="inline-flex items-center gap-2.5 text-xs tracking-[0.08em] text-ink-muted">
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${isOpen ? 'bg-moss-500 animate-pulse' : 'bg-earth-400'}`}
      />
      <span>{label}</span>
    </div>
  )
}
