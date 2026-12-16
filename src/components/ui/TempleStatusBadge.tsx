'use client'

import { useSyncExternalStore } from 'react'

interface TempleStatus {
  isOpen: boolean
  label: string
}

const DEFAULT_STATUS: TempleStatus = {
  isOpen: false,
  label: 'Horário de Brasília',
}

function getCurrentTempleStatus(): TempleStatus {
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

    const isOpen = totalMinutes >= openStart && totalMinutes < openEnd
    return {
      isOpen,
      label: isOpen ? 'Aberto para visitação agora' : 'Em recolhimento · reabre às 9h',
    }
  } catch {
    return DEFAULT_STATUS
  }
}

let cachedStatus: TempleStatus | null = null

function getClientSnapshot(): TempleStatus {
  if (!cachedStatus) {
    cachedStatus = getCurrentTempleStatus()
  }
  return cachedStatus
}

function subscribe(callback: () => void) {
  const id = window.setInterval(() => {
    cachedStatus = getCurrentTempleStatus()
    callback()
  }, 60000)

  return () => window.clearInterval(id)
}

export function TempleStatusBadge() {
  const status = useSyncExternalStore(subscribe, getClientSnapshot, () => DEFAULT_STATUS)

  return (
    <div className="inline-flex items-center gap-2.5 text-xs tracking-[0.08em] text-ink-muted">
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${
          status.isOpen ? 'bg-moss-500 animate-pulse' : 'bg-earth-400'
        }`}
      />
      <span>{status.label}</span>
    </div>
  )
}
