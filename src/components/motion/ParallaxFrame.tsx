'use client'

import { m, useScroll, useTransform } from 'motion/react'
import { type ReactNode, useRef } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

interface ParallaxFrameProps {
  children: ReactNode
  className?: string
  intensity?: number
}

export function ParallaxFrame({ children, className, intensity = 28 }: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [-intensity, intensity])

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <m.div
        style={prefersReducedMotion ? undefined : { y }}
        className="h-[112%] w-full -translate-y-[6%]"
      >
        {children}
      </m.div>
    </div>
  )
}
