'use client'

import { RotateCw } from 'lucide-react'
import Image, { type StaticImageData } from 'next/image'
import { type KeyboardEvent, useState } from 'react'

import type { MonkMember } from '@/data/content'

interface MonkCardProps {
  member: MonkMember
  imageSrc: StaticImageData
  tone: 'sage' | 'earth' | 'washi'
}

const TONE_CLASSES: Record<MonkCardProps['tone'], string> = {
  sage: 'bg-washi-sage/82',
  earth: 'bg-earth-100/86',
  washi: 'bg-washi-warm/86',
}

/**
 * True GPU-accelerated 3D flip card (front portrait <-> back biography).
 * Uses explicit CSS 3D perspective + rotateY transition so the physical turn
 * is always silky smooth in both directions with 0px parent height shift.
 */
export function MonkCard({ member, imageSrc, tone }: MonkCardProps) {
  const [flipped, setFlipped] = useState(false)

  const toggleFlip = () => {
    if (typeof window !== 'undefined' && window.getSelection()?.toString()) {
      return
    }
    setFlipped((prev) => !prev)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      toggleFlip()
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={
        flipped
          ? `Voltar para retrato de ${member.name}`
          : `Virar card para ler a biografia completa de ${member.name}`
      }
      onClick={toggleFlip}
      onKeyDown={handleKeyDown}
      data-cursor={flipped ? 'VOLTAR' : 'VIRAR'}
      className="group relative h-[500px] cursor-pointer [perspective:1500px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss-600 sm:h-[520px]"
    >
      <div
        style={{
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transformStyle: 'preserve-3d',
          transition: 'transform 820ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative h-full w-full will-change-transform"
      >
        {/* FRONT FACE — Portrait & Concise Introduction */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className={`absolute inset-0 flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[2.25rem] p-8 text-center shadow-[0_18px_48px_rgba(42,55,31,0.08)] backdrop-blur-md transition-shadow duration-500 group-hover:shadow-[0_26px_64px_rgba(42,55,31,0.14)] sm:p-10 ${
            flipped ? 'pointer-events-none' : 'pointer-events-auto'
          } ${TONE_CLASSES[tone]}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-moss-300/22 blur-3xl"
          />

          <div className="relative z-10 space-y-1.5">
            <p className="text-[11px] font-medium tracking-[0.2em] text-moss-600 uppercase">
              {member.role}
            </p>
            {member.years ? <p className="text-xs text-earth-500">{member.years}</p> : null}
          </div>

          <div className="relative z-10 h-40 w-40 shrink-0 overflow-hidden rounded-full shadow-[0_16px_40px_rgba(42,55,31,0.14)] transition-transform duration-700 group-hover:scale-105 sm:h-44 sm:w-44">
            <Image
              src={imageSrc}
              alt={member.alt}
              placeholder="blur"
              sizes="176px"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative z-10 space-y-3">
            <h3 className="font-display text-3xl font-light text-moss-900">{member.name}</h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-ink-soft">{member.summary}</p>
          </div>

          <div className="relative z-10 inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-moss-700 uppercase transition group-hover:text-earth-600">
            <RotateCw
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-180"
              aria-hidden="true"
            />
            <span>Toque para ler biografia</span>
          </div>
        </div>

        {/* BACK FACE — Full Biography & Credentials */}
        <div
          style={{
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
          className={`absolute inset-0 flex h-full w-full flex-col justify-between overflow-hidden rounded-[2.25rem] bg-washi/96 p-7 text-left shadow-[0_24px_60px_rgba(42,55,31,0.15)] backdrop-blur-xl sm:p-8 ${
            flipped ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <svg
            viewBox="0 0 220 220"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 opacity-[0.07] text-moss-700"
          >
            <path
              d="M164 58A76 76 0 1 0 180 132"
              stroke="currentColor"
              strokeWidth="12"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 flex items-start justify-between gap-4 border-b border-moss-500/12 pb-3">
            <div>
              <p className="text-[11px] font-medium tracking-[0.2em] text-moss-600 uppercase">
                {member.role}
              </p>
              <h4 className="mt-1 font-display text-2xl font-normal text-moss-900 sm:text-3xl">
                {member.name}
              </h4>
            </div>

            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-moss-500/10 text-moss-700">
              <RotateCw className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <div className="relative z-10 my-4 grow overflow-y-auto pr-1">
            <p className="text-justify text-sm leading-relaxed text-ink-soft sm:leading-7">
              {member.fullBio}
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex flex-wrap gap-1.5">
              {member.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-moss-500/10 px-3 py-1 text-[11px] text-moss-700"
                >
                  {item}
                </span>
              ))}
            </div>
            <span className="text-[10px] font-medium tracking-[0.18em] text-earth-600 uppercase">
              Toque para virar
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
