'use client'

import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

export type DeviceTier = 'high' | 'medium' | 'low'

export interface StageContextState {
  isInView: boolean
  prefersReducedMotion: boolean
  webglSupported: boolean
  deviceTier: DeviceTier
  maxDpr: number
}

interface StageBoundaryProps {
  children: (state: StageContextState) => ReactNode
  fallback?: ReactNode
  className?: string
  ariaLabel?: string
}

interface StageErrorBoundaryProps {
  fallback: ReactNode
  children: ReactNode
}

interface StageErrorBoundaryState {
  hasError: boolean
}

class StageErrorBoundary extends Component<StageErrorBoundaryProps, StageErrorBoundaryState> {
  state: StageErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): StageErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[StageBoundary] WebGL scene fallback activated:', error, info)
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }

    return this.props.children
  }
}

interface HardwareProfile {
  webglSupported: boolean
  deviceTier: DeviceTier
  maxDpr: number
}

const SERVER_PROFILE: HardwareProfile = {
  webglSupported: false,
  deviceTier: 'low',
  maxDpr: 1,
}

let cachedProfile: HardwareProfile | null = null

function getHardwareProfile(): HardwareProfile {
  if (typeof window === 'undefined') return SERVER_PROFILE
  if (cachedProfile) return cachedProfile

  let webglSupported = false
  try {
    const canvas = document.createElement('canvas')
    webglSupported = Boolean(
      window.WebGL2RenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    webglSupported = false
  }

  const nav = navigator as Navigator & {
    deviceMemory?: number
    connection?: { saveData?: boolean }
  }

  const cores = nav.hardwareConcurrency ?? 4
  const memory = nav.deviceMemory ?? 4
  const saveData = Boolean(nav.connection?.saveData)

  let deviceTier: DeviceTier = 'high'
  if (saveData || cores <= 2 || memory <= 2) {
    deviceTier = 'low'
  } else if (cores <= 4 || memory <= 4) {
    deviceTier = 'medium'
  }

  const maxDpr = deviceTier === 'high' ? 1.75 : deviceTier === 'medium' ? 1.4 : 1

  cachedProfile = { webglSupported, deviceTier, maxDpr }
  return cachedProfile
}

function subscribeNoop() {
  return () => {}
}

/**
 * Production-grade client boundary for WebGL / Three.js / shader experiences.
 * Provides hardware capability detection, device tiering, DPR clamping,
 * viewport pause gating, reduced-motion respect, and runtime ErrorBoundary isolation.
 */
export function StageBoundary({
  children,
  fallback = null,
  className,
  ariaLabel,
}: StageBoundaryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const profile = useSyncExternalStore(subscribeNoop, getHardwareProfile, () => SERVER_PROFILE)
  const [isInView, setIsInView] = useState(true)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(Boolean(entry?.isIntersecting))
      },
      { rootMargin: '160px 0px' }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const isStageActive = profile.webglSupported

  return (
    <div
      ref={containerRef}
      className={cn('relative', className)}
      aria-label={ariaLabel}
      data-stage-active={isStageActive ? 'true' : 'false'}
      data-device-tier={profile.deviceTier}
    >
      {isStageActive ? (
        <StageErrorBoundary fallback={fallback}>
          {children({
            isInView,
            prefersReducedMotion,
            webglSupported: profile.webglSupported,
            deviceTier: profile.deviceTier,
            maxDpr: profile.maxDpr,
          })}
        </StageErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  )
}
