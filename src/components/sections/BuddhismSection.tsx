'use client'

import Image from 'next/image'

import grid1 from '@/assets/images/grid1.png'
import grid2 from '@/assets/images/grid2.jpg'
import grid3 from '@/assets/images/grid3.jpg'
import { ZazenBreathWidget } from '@/components/experience/ZazenBreathWidget'
import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { ParallaxFrame } from '@/components/motion/ParallaxFrame'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { BUDDHISM_CONTENT } from '@/data/content'
import { useI18n } from '@/i18n'

function PrincipleIllustration({ term }: { term: string }) {
  if (term === 'Zazen') {
    return (
      <svg viewBox="0 0 64 44" fill="none" aria-hidden="true" className="h-9 w-12 text-moss-600/75">
        <circle cx="32" cy="11" r="4.5" stroke="currentColor" strokeWidth="1.4" />
        <path
          d="M22 30C23 22 27 19 32 19C37 19 41 22 42 30"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <ellipse cx="32" cy="34" rx="18" ry="4.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    )
  }

  if (term === 'Kinhin') {
    return (
      <svg viewBox="0 0 64 44" fill="none" aria-hidden="true" className="h-9 w-12 text-moss-600/75">
        <path
          d="M10 34C22 30 26 20 36 16C44 13 50 12 56 8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeDasharray="3 5"
        />
        <circle cx="20" cy="28" r="2.6" fill="currentColor" opacity="0.65" />
        <circle cx="34" cy="17" r="2.6" fill="currentColor" opacity="0.8" />
        <circle cx="48" cy="11" r="2.2" fill="currentColor" opacity="0.55" />
      </svg>
    )
  }

  if (term === 'Mizen') {
    return (
      <svg
        viewBox="0 0 64 44"
        fill="none"
        aria-hidden="true"
        className="h-9 w-12 text-earth-600/80"
      >
        <path
          d="M32 8C37 17 37 26 32 34C27 26 27 17 32 8Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M32 34C23 30 18 24 16 16C24 18 30 24 32 34Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M32 34C41 30 46 24 48 16C40 18 34 24 32 34Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 64 44" fill="none" aria-hidden="true" className="h-9 w-12 text-moss-600/75">
      <circle
        cx="32"
        cy="22"
        r="14"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeDasharray="3 5"
      />
      <path d="M10 22H22M42 22H54" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function BuddhismSection() {
  const { dict } = useI18n()

  return (
    <section
      id={BUDDHISM_CONTENT.id}
      className="relative scroll-mt-24 px-6 py-24 sm:px-12 lg:py-36"
    >
      {/* Feathered Zen pond ripples & pine branch background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,black_45%,transparent_100%)]"
      >
        <svg
          viewBox="0 0 500 500"
          fill="none"
          className="absolute top-12 right-[4%] hidden h-[460px] w-[460px] opacity-[0.06] text-moss-700 lg:block"
        >
          <circle
            cx="250"
            cy="250"
            r="210"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="3 10"
          />
          <circle cx="250" cy="250" r="158" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="250" cy="250" r="108" stroke="currentColor" strokeWidth="0.8" />
        </svg>

        <svg
          viewBox="0 0 420 220"
          fill="none"
          className="absolute bottom-12 -left-10 hidden h-52 w-auto opacity-[0.065] text-earth-700 lg:block"
        >
          <path
            d="M12 180C95 140 185 110 320 68"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse
            cx="326"
            cy="66"
            rx="18"
            ry="5"
            transform="rotate(-18 326 66)"
            fill="currentColor"
          />
          <ellipse
            cx="242"
            cy="94"
            rx="16"
            ry="4.5"
            transform="rotate(-24 242 94)"
            fill="currentColor"
          />
          <ellipse
            cx="164"
            cy="122"
            rx="15"
            ry="4.2"
            transform="rotate(-14 164 122)"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-screen-2xl space-y-16">
        {/* Top Row: Left Philosophy + Japanese Kanji Pillars (col-span-5) | Right Zazen Widget (col-span-7) */}
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <Reveal variant="fadeInTop">
                <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
                  {dict.buddhism.eyebrow}
                </p>
              </Reveal>

              <h2 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
                <SplitTextReveal text={dict.buddhism.titlePrefix} />{' '}
                <span className="italic text-earth-500">
                  <SplitTextReveal text={dict.buddhism.titleItalic} delay={0.14} />
                </span>
              </h2>

              <p className="text-justify text-sm leading-relaxed text-ink-soft sm:text-base sm:leading-7">
                <BlurTextReveal text={dict.buddhism.description} />
              </p>
            </div>

            {/* Japanese Kanji + Localized Captions + Zen Line Illustrations (2x2 balanced grid) */}
            <Reveal
              variant="fadeInBottom"
              delay={0.2}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {dict.buddhism.principles.map((item) => (
                <div
                  key={item.term}
                  className="flex flex-col gap-2 rounded-3xl bg-washi-sage/45 p-5 backdrop-blur-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-3xl font-light text-moss-800">
                      {item.kanji}
                    </span>
                    <PrincipleIllustration term={item.term} />
                  </div>
                  <p className="text-xs font-medium tracking-[0.16em] text-earth-600 uppercase">
                    {item.term}
                  </p>
                  <p className="text-justify text-xs leading-relaxed text-ink-soft">
                    {item.meaning}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Right column (col-span-7): Zazen Widget centered horizontally over the wide Zendo image directly below */}
          <Reveal variant="fadeIn" delay={0.15} className="flex justify-center lg:col-span-7">
            <ZazenBreathWidget />
          </Reveal>
        </div>

        {/* Bottom Row: Left Detail Stack (col-span-5) | Right Wide Zendo Photo (col-span-7 — exact horizontal center match with Zazen above!) */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-6 lg:col-span-5 lg:grid-cols-1">
            <Reveal variant="fadeInBottom" delay={0.08}>
              <div className="aspect-[16/10] overflow-hidden rounded-[1.75rem] shadow-[0_18px_46px_rgba(42,55,31,0.1)]">
                <Image
                  src={grid2}
                  alt={dict.buddhism.altZazenDetail}
                  placeholder="blur"
                  sizes="(max-width: 1024px) 46vw, 38vw"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>

            <Reveal variant="fadeInBottom" delay={0.14}>
              <div className="aspect-[16/10] overflow-hidden rounded-[1.75rem] shadow-[0_18px_46px_rgba(42,55,31,0.1)]">
                <Image
                  src={grid1}
                  alt={dict.buddhism.altBuddhaRelief}
                  placeholder="blur"
                  sizes="(max-width: 1024px) 46vw, 38vw"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
          </div>

          <Reveal variant="fadeInBottom" className="lg:col-span-7">
            <ParallaxFrame
              className="aspect-[16/10] h-full w-full rounded-[2rem] shadow-[0_24px_60px_rgba(42,55,31,0.12)]"
              intensity={20}
            >
              <Image
                src={grid3}
                alt={dict.buddhism.altZendoHall}
                placeholder="blur"
                sizes="(max-width: 1024px) 94vw, 56vw"
                className="h-full w-full object-cover"
              />
            </ParallaxFrame>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
