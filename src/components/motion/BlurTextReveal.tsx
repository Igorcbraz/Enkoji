'use client'

import { m, useInView } from 'motion/react'
import { Fragment, useRef } from 'react'

import { cn } from '@/lib/cn'

interface BlurTextRevealProps {
  text: string
  className?: string
  delay?: number
  immediate?: boolean
}

/**
 * Authorial ink-settling text reveal: words gently emerge from soft blur and subtle vertical lift.
 * Uses real text spaces between inline-block word tokens so CSS `text-align: justify` works natively.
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
  const words = text.split(' ')

  return (
    <span ref={containerRef} className={cn('inline', className)}>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <m.span
            className="inline-block"
            initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
            animate={
              isVisible
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 10, filter: 'blur(6px)' }
            }
            transition={{
              duration: 0.65,
              delay: delay + Math.min(index * 0.022, 0.55),
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </m.span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  )
}
