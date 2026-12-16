'use client'

import { ArrowRight, ArrowUpRight, Compass, Flower2, Footprints, Music, Trees } from 'lucide-react'
import Link from 'next/link'

import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { RETREATS_CONTENT } from '@/data/content'
import { useI18n } from '@/i18n'

function renderPillarIcon(id: string) {
  switch (id) {
    case 'zazen-kinhin':
      return <Flower2 className="h-4 w-4" aria-hidden="true" />
    case 'mindfulness':
      return <Compass className="h-4 w-4" aria-hidden="true" />
    case 'musicoterapia':
      return <Music className="h-4 w-4" aria-hidden="true" />
    default:
      return <Trees className="h-4 w-4" aria-hidden="true" />
  }
}

export function RetreatsSection() {
  const { dict } = useI18n()

  return (
    <section
      id={RETREATS_CONTENT.id}
      className="relative scroll-mt-24 px-6 py-24 sm:px-12 lg:py-36"
    >
      {/* Feathered botanical mist backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_78%_75%_at_50%_50%,black_42%,transparent_100%)]"
      >
        <svg
          viewBox="0 0 1200 300"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-x-0 top-10 h-60 w-full opacity-[0.06] text-moss-700"
        >
          <path
            d="M0 220C220 120 420 260 640 150C860 40 1020 180 1200 110"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M0 260C260 175 490 285 730 190C930 110 1070 215 1200 165"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-screen-2xl space-y-16">
        {/* Heading */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <Reveal variant="fadeInTop">
              <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
                {dict.retreats.badge}
              </p>
            </Reveal>

            <h2 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
              <SplitTextReveal text={dict.retreats.title} />{' '}
              <span className="italic text-earth-500">
                <SplitTextReveal text={dict.retreats.titleItalic} delay={0.14} />
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-justify text-sm leading-relaxed text-ink-soft sm:text-base sm:leading-7">
              <BlurTextReveal text={dict.retreats.caption} />
            </p>
          </div>
        </div>

        {/* Open-Air Editorial Pillars (Zero Heavy Boxes — unmistakably informational) */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 border-t border-moss-500/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {dict.retreats.pillars.map((pillar, idx) => (
            <Reveal
              key={pillar.id}
              variant="fadeInBottom"
              delay={0.05 * idx}
              className="space-y-3.5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-moss-500/10 text-moss-700">
                  {renderPillarIcon(pillar.id)}
                </span>
                <span className="font-sans text-[11px] font-medium tracking-[0.18em] text-earth-600 uppercase">
                  0{idx + 1} · {pillar.tag}
                </span>
              </div>

              <h3 className="font-display text-3xl leading-tight font-light text-moss-800">
                {pillar.title}
              </h3>

              <p className="text-justify text-sm leading-relaxed text-ink-soft">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Unified Dual-Choice Action Bar — zero outer border frame, crisp fused 2-option bar */}
        <Reveal variant="fadeInBottom" delay={0.14} className="space-y-4">
          <p className="text-center text-[11px] font-medium tracking-[0.22em] text-ink-muted uppercase">
            {dict.retreats.chooseHeading}
          </p>

          <div className="mx-auto grid max-w-4xl grid-cols-1 divide-y divide-washi/15 overflow-hidden rounded-2xl shadow-[0_18px_46px_rgba(42,55,31,0.14)] md:grid-cols-2 md:divide-x md:divide-y-0 md:rounded-full">
            {/* Option 1: Retreats Pre-reserve */}
            <TrackedLink
              href={RETREATS_CONTENT.primaryCtaHref}
              analyticsKey="retreats.prereserve"
              data-cursor={dict.retreats.cursorRetreats}
              className="group relative flex items-center justify-between gap-3 bg-moss-700 px-5 py-3.5 text-washi transition duration-300 hover:bg-moss-800 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-washi md:px-7 md:py-4.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-washi/15 text-washi sm:h-10 sm:w-10">
                  <Trees className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-medium tracking-[0.15em] text-washi/75 uppercase">
                    {dict.retreats.optionRetreatEyebrow}
                  </p>
                  <p className="truncate font-display text-lg leading-tight font-light text-washi sm:text-2xl">
                    {dict.retreats.optionRetreatTitle}
                  </p>
                </div>
              </div>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-washi text-moss-800 transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </TrackedLink>

            {/* Option 2: Caminhada Zen */}
            <Link
              href="/caminhadas"
              data-cursor={dict.retreats.cursorWalk}
              className="group relative flex items-center justify-between gap-3 bg-earth-600 px-5 py-3.5 text-washi transition duration-300 hover:bg-earth-700 focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-washi md:px-7 md:py-4.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-washi/15 text-washi sm:h-10 sm:w-10">
                  <Footprints className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-medium tracking-[0.15em] text-washi/80 uppercase">
                    {dict.retreats.optionWalkEyebrow}
                  </p>
                  <p className="truncate font-display text-lg leading-tight font-light text-washi sm:text-2xl">
                    {dict.retreats.optionWalkTitle}
                  </p>
                </div>
              </div>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-washi text-earth-700 transition-transform duration-300 group-hover:scale-105 group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
