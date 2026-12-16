'use client'

import { m, type Transition } from 'motion/react'
import type { ReactNode } from 'react'

export type RevealVariant = 'fadeIn' | 'fadeInTop' | 'fadeInBottom' | 'fadeInLeft' | 'fadeInRight'

interface RevealProps {
  children: ReactNode
  variant?: RevealVariant
  delay?: number
  className?: string
  id?: string
  immediate?: boolean
}

const OFFSETS: Record<RevealVariant, { x: number; y: number }> = {
  fadeIn: { x: 0, y: 0 },
  fadeInTop: { x: 0, y: -24 },
  fadeInBottom: { x: 0, y: 24 },
  fadeInLeft: { x: 32, y: 0 },
  fadeInRight: { x: -32, y: 0 },
}

const TRANSITION_BASE: Transition = {
  duration: 0.65,
  ease: [0.16, 1, 0.3, 1],
}

export function Reveal({
  children,
  variant = 'fadeIn',
  delay = 0,
  className,
  id,
  immediate = false,
}: RevealProps) {
  const offset = OFFSETS[variant]
  const transition: Transition = { ...TRANSITION_BASE, delay }

  if (immediate) {
    return (
      <m.div
        id={id}
        className={className}
        initial={{ opacity: 0, x: offset.x, y: offset.y }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={transition}
      >
        {children}
      </m.div>
    )
  }

  return (
    <m.div
      id={id}
      className={className}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.22, margin: '0px 0px -16% 0px' }}
      transition={transition}
    >
      {children}
    </m.div>
  )
}
