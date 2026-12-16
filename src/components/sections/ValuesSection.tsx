'use client'

import { type PointerEvent, useEffect, useRef, useState } from 'react'

import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { HISTORY_CONTENT } from '@/data/content'

const VALUES_ROW_ONE = [
  { word: 'Amor', note: 'Compaixão serena que acolhe todos os seres sem distinção.', filled: true },
  {
    word: 'Espiritualidade',
    note: 'Presença viva no cotidiano, além das formas e palavras.',
    filled: false,
  },
  {
    word: 'Sustentabilidade',
    note: 'Respeito profundo à Mata Atlântica que abriga o templo.',
    filled: true,
  },
  { word: 'Integridade', note: 'Coerência entre pensamento, palavra e gesto.', filled: false },
  {
    word: 'Responsabilidade',
    note: 'Cuidado consciente com a sangha e com as próximas gerações.',
    filled: true,
  },
] as const

const VALUES_ROW_TWO = [
  { word: 'Quietude', note: 'O silêncio fértil onde a mente repousa e desperta.', filled: false },
  {
    word: 'Natureza',
    note: 'A serra, a neblina e o vento como mestres silenciosos.',
    filled: true,
  },
  { word: 'Excelência', note: 'Atenção plena dedicada até ao menor gesto diário.', filled: false },
  { word: 'Abundância', note: 'Gratidão que reconhece a plenitude do instante.', filled: true },
  { word: 'Prosperidade', note: 'Harmonia material e espiritual compartilhada.', filled: false },
] as const

export function ValuesSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const rowOneRef = useRef<HTMLDivElement | null>(null)
  const rowTwoRef = useRef<HTMLDivElement | null>(null)
  const isHoveredRef = useRef(false)
  const dragRowOneRef = useRef(0)
  const dragRowTwoRef = useRef(0)
  const activeDragRef = useRef<{
    row: 1 | 2
    pointerId: number
    startX: number
    startOffset: number
  } | null>(null)

  const [activeNote, setActiveNote] = useState<string>(
    'Passe o cursor ou arraste horizontalmente para contemplar os pilares que guiam o Enkoji.'
  )

  useEffect(() => {
    let targetProgress = 0
    let smoothProgress = 0
    let ambientOffset = 0
    let lastTime = performance.now()
    let rafId = 0

    const computeProgress = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const viewportHeight = window.innerHeight || 1
      const totalTravel = viewportHeight + rect.height
      const raw = (viewportHeight - rect.top) / Math.max(totalTravel, 1)
      targetProgress = Math.max(0, Math.min(1, raw))
    }

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      const damping = 1 - Math.exp(-5.5 * dt)
      smoothProgress += (targetProgress - smoothProgress) * damping

      if (!isHoveredRef.current && !activeDragRef.current) {
        ambientOffset = (ambientOffset + dt * 16) % 900
      }

      const rowOneX = 80 - smoothProgress * 560 - ambientOffset * 0.25 + dragRowOneRef.current
      const rowTwoX = -480 + smoothProgress * 540 + ambientOffset * 0.25 + dragRowTwoRef.current

      if (rowOneRef.current) {
        rowOneRef.current.style.transform = `translate3d(${rowOneX.toFixed(2)}px, 0, 0)`
      }
      if (rowTwoRef.current) {
        rowTwoRef.current.style.transform = `translate3d(${rowTwoX.toFixed(2)}px, 0, 0)`
      }

      rafId = window.requestAnimationFrame(tick)
    }

    computeProgress()
    smoothProgress = targetProgress
    window.addEventListener('scroll', computeProgress, { passive: true })
    window.addEventListener('resize', computeProgress, { passive: true })
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('scroll', computeProgress)
      window.removeEventListener('resize', computeProgress)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  const handleStartDrag = (row: 1 | 2, event: PointerEvent<HTMLDivElement>) => {
    activeDragRef.current = {
      row,
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: row === 1 ? dragRowOneRef.current : dragRowTwoRef.current,
    }
  }

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = activeDragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const dx = event.clientX - drag.startX
    if (Math.abs(dx) > 6 && !event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (Math.abs(dx) > 6) {
      const nextOffset = Math.max(-700, Math.min(700, drag.startOffset + dx))
      if (drag.row === 1) {
        dragRowOneRef.current = nextOffset
      } else {
        dragRowTwoRef.current = nextOffset
      }
    }
  }

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = activeDragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    activeDragRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const mission = HISTORY_CONTENT.pillars[0]
  const vision = HISTORY_CONTENT.pillars[1]

  return (
    <section
      ref={sectionRef}
      aria-label="Missão, Visão e Valores"
      className="relative overflow-x-clip py-28 lg:py-40"
    >
      {/* Subtle full-width organic watercolor shift + lotus ink silhouette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_50%,rgba(206,228,182,0.22)_0%,rgba(243,236,228,0.16)_48%,transparent_80%)]"
      />

      <svg
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[6%] h-44 w-72 opacity-[0.065] text-moss-700"
      >
        <path
          d="M180 20C205 68 205 124 180 172C155 124 155 68 180 20Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M180 172C132 154 102 118 92 70C138 82 168 118 180 172Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M180 172C228 154 258 118 268 70C222 82 192 118 180 172Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M62 184C130 166 230 166 298 184"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 8"
        />
      </svg>

      {/* Part 1: Mission & Vision — spacious borderless editorial spread */}
      <div className="relative z-10 mx-auto max-w-screen-2xl px-6 sm:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal variant="fadeInBottom" className="relative space-y-5 lg:col-span-6">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-3 font-display text-8xl font-light italic text-moss-500/12 select-none"
            >
              Missão
            </span>
            <p className="relative text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
              Missão
            </p>
            <p className="relative text-justify font-display text-2xl leading-snug font-light text-moss-900 sm:text-3xl lg:text-[2.1rem] lg:leading-[1.28]">
              <BlurTextReveal text={mission.description} />
            </p>
          </Reveal>

          <Reveal
            variant="fadeInBottom"
            delay={0.14}
            className="relative space-y-5 lg:col-span-6 lg:pt-16"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-3 font-display text-8xl font-light italic text-earth-500/12 select-none lg:top-6"
            >
              Visão
            </span>
            <p className="relative text-xs font-medium tracking-[0.24em] text-earth-600 uppercase">
              Visão
            </p>
            <p className="relative text-justify font-display text-2xl leading-snug font-light text-moss-900 sm:text-3xl lg:text-[2.1rem] lg:leading-[1.28]">
              <BlurTextReveal text={vision.description} delay={0.12} />
            </p>
          </Reveal>
        </div>
      </div>

      {/* Part 2: Silky Draggable + Scroll-Driven Horizontal Kinetic Values River */}
      <div
        className="relative z-10 mt-24 space-y-6 lg:mt-32"
        onMouseEnter={() => {
          isHoveredRef.current = true
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false
        }}
      >
        <div className="mx-auto max-w-screen-2xl px-6 sm:px-12">
          <p className="text-xs font-medium tracking-[0.26em] text-moss-600 uppercase">
            Nossos Valores
          </p>
        </div>

        <div className="space-y-3 overflow-x-clip py-4 select-none">
          {/* Stream 1: Glides Left — Draggable */}
          <div
            onPointerDown={(event) => handleStartDrag(1, event)}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className="cursor-grab touch-pan-y active:cursor-grabbing"
          >
            <div
              ref={rowOneRef}
              className="flex w-max items-baseline gap-10 px-6 will-change-transform sm:gap-16"
            >
              {[...VALUES_ROW_ONE, ...VALUES_ROW_ONE, ...VALUES_ROW_ONE].map((item, idx) => (
                <button
                  key={`${item.word}-${idx}`}
                  type="button"
                  onMouseEnter={() => setActiveNote(`${item.word} — ${item.note}`)}
                  onFocus={() => setActiveNote(`${item.word} — ${item.note}`)}
                  className={`cursor-grab font-display text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.98] font-light tracking-[-0.02em] transition-all duration-300 hover:scale-[1.03] active:cursor-grabbing focus-visible:outline-none ${
                    item.filled
                      ? 'text-moss-700 hover:text-moss-900'
                      : 'text-stroke-moss italic hover:text-moss-600'
                  }`}
                >
                  {item.word}
                </button>
              ))}
            </div>
          </div>

          {/* Stream 2: Glides Right — Draggable */}
          <div
            onPointerDown={(event) => handleStartDrag(2, event)}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className="cursor-grab touch-pan-y active:cursor-grabbing"
          >
            <div
              ref={rowTwoRef}
              className="flex w-max items-baseline gap-10 px-6 will-change-transform sm:gap-16"
            >
              {[...VALUES_ROW_TWO, ...VALUES_ROW_TWO, ...VALUES_ROW_TWO].map((item, idx) => (
                <button
                  key={`${item.word}-${idx}`}
                  type="button"
                  onMouseEnter={() => setActiveNote(`${item.word} — ${item.note}`)}
                  onFocus={() => setActiveNote(`${item.word} — ${item.note}`)}
                  className={`cursor-grab font-display text-[clamp(3.2rem,8vw,7.4rem)] leading-[0.98] font-light tracking-[-0.02em] transition-all duration-300 hover:scale-[1.03] active:cursor-grabbing focus-visible:outline-none ${
                    item.filled
                      ? 'italic text-earth-500 hover:text-earth-700'
                      : 'text-stroke-earth hover:text-earth-600'
                  }`}
                >
                  {item.word}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-screen-2xl px-6 sm:px-12">
          <p
            aria-live="polite"
            className="min-h-6 text-sm italic text-ink-muted transition-opacity duration-300 sm:text-base"
          >
            {activeNote}
          </p>
        </div>
      </div>
    </section>
  )
}
