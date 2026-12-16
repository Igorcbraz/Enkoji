'use client'

import type { StaticImageData } from 'next/image'

import person1 from '@/assets/images/person1.png'
import person2 from '@/assets/images/person2.png'
import person3 from '@/assets/images/person3.png'
import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { type MonkMember, MONKS_CONTENT } from '@/data/content'
import { useI18n } from '@/i18n'

import { MonkCard } from './MonkCard'

const MONK_IMAGES: Record<MonkMember['imageKey'], StaticImageData> = {
  person1,
  person2,
  person3,
}

const CARD_TONES = ['sage', 'earth', 'washi'] as const

export function MonksSection() {
  const { dict } = useI18n()

  return (
    <section id={MONKS_CONTENT.id} className="relative scroll-mt-24 px-6 py-24 sm:px-12 lg:py-32">
      {/* Feathered botanical bamboo & ink water-ring background — zero harsh cuts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_85%_75%_at_50%_50%,black_45%,transparent_100%)]"
      >
        <svg
          viewBox="0 0 260 460"
          fill="none"
          className="absolute top-6 right-0 hidden h-96 w-auto opacity-[0.07] text-moss-700 lg:block"
        >
          <path d="M188 450C180 310 172 165 156 12" stroke="currentColor" strokeWidth="2.4" />
          <path d="M222 450C216 330 212 210 202 80" stroke="currentColor" strokeWidth="1.5" />
          <path d="M170 190C118 174 82 170 40 156" stroke="currentColor" strokeWidth="1.2" />
          <ellipse
            cx="42"
            cy="154"
            rx="18"
            ry="5"
            transform="rotate(14 42 154)"
            fill="currentColor"
          />
          <ellipse
            cx="94"
            cy="169"
            rx="15"
            ry="4.5"
            transform="rotate(8 94 169)"
            fill="currentColor"
          />
        </svg>

        <svg
          viewBox="0 0 380 380"
          fill="none"
          className="absolute bottom-0 -left-16 hidden h-80 w-80 opacity-[0.06] text-earth-700 lg:block"
        >
          <circle
            cx="190"
            cy="190"
            r="142"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="4 10"
          />
          <circle cx="190" cy="190" r="96" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-screen-2xl space-y-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <Reveal variant="fadeInTop">
              <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
                {dict.monks.eyebrow}
              </p>
            </Reveal>
            <h2 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
              <SplitTextReveal text={dict.monks.titlePrefix} />{' '}
              <span className="italic text-earth-500">
                <SplitTextReveal text={dict.monks.titleItalic} delay={0.14} />
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-justify text-sm leading-relaxed text-ink-soft sm:text-base">
            <BlurTextReveal text={dict.monks.caption} delay={0.14} />
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {dict.monks.members.map((member, index) => (
            <Reveal
              key={member.id}
              variant="fadeInBottom"
              delay={index * 0.1}
              className={index === 1 ? 'lg:mt-10' : ''}
            >
              <MonkCard
                member={member}
                imageSrc={MONK_IMAGES[member.imageKey]}
                tone={CARD_TONES[index % CARD_TONES.length] ?? 'sage'}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
