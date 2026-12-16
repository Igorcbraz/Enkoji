'use client'

import { useEffect, useRef, useState } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'

export function CinematicCursor() {
  const prefersReducedMotion = useReducedMotion()
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const [cursorLabel, setCursorLabel] = useState<string | null>(null)
  const [isInteractive, setIsInteractive] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) return
    if (typeof window === 'undefined') return

    const hasFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!hasFinePointer) return

    let targetX = -100
    let targetY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
      setIsVisible(true)

      const target = event.target as HTMLElement | null
      const cursorTarget = target?.closest<HTMLElement>('[data-cursor], a, button')
      if (cursorTarget) {
        setIsInteractive(true)
        setCursorLabel(cursorTarget.getAttribute('data-cursor'))
      } else {
        setIsInteractive(false)
        setCursorLabel(null)
      }
    }

    const onPointerLeave = () => {
      setIsVisible(false)
    }

    const render = () => {
      ringX += (targetX - ringX) * 0.14
      ringY += (targetY - ringY) * 0.14

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }

      rafId = window.requestAnimationFrame(render)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    rafId = window.requestAnimationFrame(render)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.cancelAnimationFrame(rafId)
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-90 hidden h-2 w-2 rounded-full bg-moss-600 transition-opacity duration-300 md:block ${
          isVisible ? 'opacity-80' : 'opacity-0'
        }`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-90 hidden items-center justify-center rounded-full transition-[width,height,background-color,opacity] duration-300 ease-out md:flex ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${
          cursorLabel
            ? 'h-20 w-20 bg-moss-700/90 text-washi shadow-lg backdrop-blur-xs'
            : isInteractive
              ? 'h-11 w-11 bg-moss-500/12'
              : 'h-8 w-8 bg-moss-500/6'
        }`}
      >
        {cursorLabel ? (
          <span className="text-[9px] font-medium tracking-[0.2em] uppercase">{cursorLabel}</span>
        ) : null}
      </div>
    </>
  )
}
