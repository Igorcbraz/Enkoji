'use client'

let activeRafId = 0

/**
 * Smoothly scrolls to an element matching `#id` using a custom quartic ease-out RAF animation
 * so navigation links always glide smoothly regardless of OS smooth-scroll / reduced-motion quirks.
 */
export function smoothScrollToHash(hash: string, offsetPx = 84) {
  if (typeof window === 'undefined') return

  if (hash === '#' || hash === '') {
    animateScrollTo(0)
    return
  }

  const targetId = hash.startsWith('#') ? hash.slice(1) : hash
  const element = document.getElementById(targetId)
  if (!element) return

  const targetY = Math.max(0, element.getBoundingClientRect().top + window.scrollY - offsetPx)
  animateScrollTo(targetY)
  window.history.replaceState(null, '', `#${targetId}`)
}

export function animateScrollTo(
  targetY: number,
  durationMs = 820,
  onComplete?: () => void
): () => void {
  if (typeof window === 'undefined') return () => {}

  if (activeRafId) {
    window.cancelAnimationFrame(activeRafId)
    activeRafId = 0
  }

  const startY = window.scrollY
  const distance = targetY - startY
  if (Math.abs(distance) < 2) {
    onComplete?.()
    return () => {}
  }

  let cancelled = false
  const startTime = performance.now()

  const cancel = () => {
    cancelled = true
    if (activeRafId) {
      window.cancelAnimationFrame(activeRafId)
      activeRafId = 0
    }
    cleanupListeners()
    onComplete?.()
  }

  const cleanupListeners = () => {
    window.removeEventListener('wheel', cancel)
    window.removeEventListener('touchstart', cancel)
    window.removeEventListener('keydown', cancel)
  }

  window.addEventListener('wheel', cancel, { passive: true, once: true })
  window.addEventListener('touchstart', cancel, { passive: true, once: true })
  window.addEventListener('keydown', cancel, { passive: true, once: true })

  const step = (now: number) => {
    if (cancelled) return
    const elapsed = now - startTime
    const progress = Math.min(1, elapsed / durationMs)
    // Quartic ease-out (silky Zen deceleration)
    const eased = 1 - Math.pow(1 - progress, 4)
    window.scrollTo(0, startY + distance * eased)

    if (progress < 1) {
      activeRafId = window.requestAnimationFrame(step)
    } else {
      activeRafId = 0
      cleanupListeners()
      onComplete?.()
    }
  }

  activeRafId = window.requestAnimationFrame(step)
  return cancel
}
