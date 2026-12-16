'use client'

/**
 * Smoothly scrolls to an element matching `#id` using a custom cubic-out RAF animation
 * so navigation links always glide smoothly regardless of OS smooth-scroll quirks.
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

function animateScrollTo(targetY: number, durationMs = 820) {
  const startY = window.scrollY
  const distance = targetY - startY
  if (Math.abs(distance) < 2) return

  const startTime = performance.now()

  const step = (now: number) => {
    const elapsed = now - startTime
    const progress = Math.min(1, elapsed / durationMs)
    // Quartic ease-out (silky Zen deceleration)
    const eased = 1 - Math.pow(1 - progress, 4)
    window.scrollTo(0, startY + distance * eased)

    if (progress < 1) {
      window.requestAnimationFrame(step)
    }
  }

  window.requestAnimationFrame(step)
}
