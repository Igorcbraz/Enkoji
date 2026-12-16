'use client'

import { m, useInView } from 'motion/react'
import { useRef } from 'react'

import { cn } from '@/lib/cn'

interface SplitTextRevealProps {
  text: string
  className?: string
  delay?: number
  immediate?: boolean
}

export function SplitTextReveal({
  text,
  className,
  delay = 0,
  immediate = false,
}: SplitTextRevealProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2, margin: '0px 0px -16% 0px' })
  const isVisible = immediate || isInView
  const isCjkNoSpaces =
    !text.includes(' ') && /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(text)

  if (isCjkNoSpaces) {
    return (
      <span ref={containerRef} className={cn('inline', className)}>
        <m.span
          key={text}
          className="inline-block"
          initial={{ y: '40%', opacity: 0 }}
          animate={isVisible ? { y: '0%', opacity: 1 } : { y: '40%', opacity: 0 }}
          transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
        >
          {text}
        </m.span>
      </span>
    )
  }

  const words = text.split(' ')

  return (
    <span ref={containerRef} className={cn('inline-flex flex-wrap gap-x-[0.26em]', className)}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden pr-[0.18em] pb-[0.08em] -mr-[0.18em]"
        >
          <m.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            animate={isVisible ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{
              duration: 0.78,
              delay: delay + index * 0.055,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </m.span>
        </span>
      ))}
    </span>
  )
}
