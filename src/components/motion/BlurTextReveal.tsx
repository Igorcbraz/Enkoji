'use client'

import { m, useInView } from 'motion/react'
import { useRef } from 'react'

import { cn } from '@/lib/cn'

interface BlurTextRevealProps {
  text: string
  className?: string
  delay?: number
  immediate?: boolean
}

/**
 * Authorial ink-settling text reveal: gently emerges from soft blur and subtle lift.
 * Keeps a single DOM node per paragraph so native `text-align: justify`, CJK wrapping,
 * and Lighthouse DOM size / TBT stay fast and clean.
 */
export function BlurTextReveal({
  text,
  className,
  delay = 0,
  immediate = false,
}: BlurTextRevealProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2, margin: '0px 0px -16% 0px' })
  const isVisible = immediate || isInView

  return (
    <m.span
      ref={containerRef}
      key={text}
      className={cn('inline-block', className)}
      initial={immediate ? false : { opacity: 0, y: 10, filter: 'blur(5px)' }}
      animate={
        isVisible
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y: 10, filter: 'blur(5px)' }
      }
      transition={{
        duration: 0.68,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {text}
    </m.span>
  )
}
