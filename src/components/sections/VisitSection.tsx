'use client'

import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Clock,
  Compass,
  Flower2,
  MapPin,
  Navigation,
  Trees,
} from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import Link from 'next/link'
import { useState } from 'react'

import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { SocialIcon } from '@/components/ui/SocialIcons'
import { TempleStatusBadge } from '@/components/ui/TempleStatusBadge'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { VISIT_CONTENT } from '@/data/content'
import { EXTERNAL_LINKS } from '@/data/links'
import { useI18n } from '@/i18n'

interface VisitSectionProps {
  syncedWithGoogle?: boolean
}

export function VisitSection({ syncedWithGoogle = false }: VisitSectionProps) {
  const { dict } = useI18n()
  const [routesOpen, setRoutesOpen] = useState(false)

  const scheduleCard = VISIT_CONTENT.cards[0]
  const retreatCard = VISIT_CONTENT.cards[1]
  const locationCard = VISIT_CONTENT.cards[2]

  return (
    <section
      id={VISIT_CONTENT.id}
      className="relative scroll-mt-24 px-6 pt-10 pb-24 sm:px-12 lg:pt-16 lg:pb-32"
    >
      {/* Feathered Zen sand-garden ripple & bamboo background — zero hard cut-offs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_78%_72%_at_50%_50%,black_45%,transparent_100%)]"
      >
        <svg
          viewBox="0 0 420 420"
          fill="none"
          className="absolute top-8 -left-16 hidden h-88 w-88 opacity-[0.07] text-moss-700 lg:block"
        >
          <circle
            cx="210"
            cy="210"
            r="165"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="4 10"
          />
          <circle cx="210" cy="210" r="118" stroke="currentColor" strokeWidth="1" />
          <circle cx="210" cy="210" r="72" stroke="currentColor" strokeWidth="0.9" />
          <ellipse cx="182" cy="216" rx="34" ry="22" fill="currentColor" opacity="0.32" />
          <ellipse cx="242" cy="194" rx="22" ry="14" fill="currentColor" opacity="0.24" />
        </svg>

        <svg
          viewBox="0 0 440 240"
          fill="none"
          className="absolute right-0 bottom-4 hidden h-56 w-auto opacity-[0.065] text-earth-700 lg:block"
        >
          <path
            d="M420 20C340 42 265 92 178 168"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M312 68C295 112 276 144 252 178"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <ellipse
            cx="174"
            cy="172"
            rx="18"
            ry="5"
            transform="rotate(-38 174 172)"
            fill="currentColor"
          />
          <ellipse
            cx="248"
            cy="182"
            rx="16"
            ry="4.5"
            transform="rotate(-52 248 182)"
            fill="currentColor"
          />
          <ellipse
            cx="292"
            cy="58"
            rx="16"
            ry="4.8"
            transform="rotate(-16 292 58)"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid max-w-screen-2xl grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-12">
        {/* Left Column: Visiting Hours */}
        <div className="space-y-9 lg:col-span-5">
          <div className="space-y-4">
            <TempleStatusBadge />
            <h2 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
              <SplitTextReveal text={dict.visit.titlePrefix} />{' '}
              <span className="italic text-earth-500">
                <SplitTextReveal text={dict.visit.titleItalic} delay={0.14} />
              </span>
            </h2>
            <p className="max-w-md text-justify text-sm leading-relaxed text-ink-soft sm:text-base">
              <BlurTextReveal text={dict.visit.caption} />
            </p>
          </div>

          <Reveal variant="fadeInBottom" className="space-y-5 pt-2">
            <div className="flex items-center gap-3 text-moss-700">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-moss-500/12">
                <Clock className="h-4 w-4 text-moss-600" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium tracking-[0.2em] uppercase">
                {dict.visit.hoursHeading}
              </span>
            </div>

            <dl className="divide-y divide-moss-500/15">
              {dict.visit.hoursLines.map((line) => (
                <div
                  key={line.day}
                  className="flex items-baseline justify-between gap-4 py-4 text-sm sm:text-base"
                >
                  <dt className="text-ink-soft">{line.day}</dt>
                  <dd className="font-display text-xl font-normal text-moss-700 sm:text-2xl">
                    {line.hours}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-2">
              <TrackedLink
                href={scheduleCard.href}
                analyticsKey={scheduleCard.analyticsKey}
                data-cursor={dict.visit.cursorSchedule}
                className="group inline-flex items-center gap-3 rounded-full bg-moss-500/10 py-2.5 pr-5 pl-3 text-xs font-medium tracking-[0.16em] text-moss-700 uppercase transition duration-300 hover:bg-moss-600 hover:text-washi"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-washi/80 text-moss-700 transition group-hover:bg-washi/20 group-hover:text-washi">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{dict.visit.scheduleButton}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </TrackedLink>
            </div>

            <p className="text-justify text-xs leading-relaxed text-ink-muted">
              {dict.visit.scheduleNote}
              {syncedWithGoogle ? ` ${dict.visit.syncedGoogleNote}` : ''}
            </p>
          </Reveal>
        </div>

        {/* Right Column: Balanced 2-Card Top Row + Full-Width Práticas Fixas Panel Underneath */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 lg:pt-4">
          {/* Retreats & Vivências */}
          <Reveal
            variant="fadeInBottom"
            delay={0.1}
            className="group relative flex min-h-80 flex-col justify-between overflow-hidden rounded-[2.25rem] bg-washi-sage/75 p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:bg-washi-sage sm:p-9"
          >
            <svg
              viewBox="0 0 180 180"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -bottom-8 h-44 w-44 opacity-[0.11] text-moss-700 transition-transform duration-700 group-hover:scale-110"
            >
              <path
                d="M90 24C108 58 108 98 90 132C72 98 72 58 90 24Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M90 132C58 118 38 92 32 58C64 66 84 90 90 132Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M90 132C122 118 142 92 148 58C116 66 96 90 90 132Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>

            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-moss-600/12 text-moss-700">
                  <Trees className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-washi/70 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-moss-700 uppercase">
                  {dict.visit.retreatBadge}
                </span>
              </div>

              <h3 className="font-display text-4xl font-light text-moss-800">
                {dict.visit.retreatTitle}
              </h3>

              <p className="text-justify text-sm leading-relaxed text-ink-soft sm:text-[15px] sm:leading-7">
                {dict.visit.retreatSummary}
              </p>
            </div>

            <div className="relative z-10 pt-7">
              <TrackedLink
                href={retreatCard.href}
                analyticsKey={retreatCard.analyticsKey}
                data-cursor={dict.visit.cursorRetreats}
                className="inline-flex items-center gap-2.5 rounded-full bg-moss-600/90 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-washi uppercase transition hover:bg-moss-700"
              >
                <span>{dict.visit.retreatButton}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </TrackedLink>
            </div>
          </Reveal>

          {/* Location + Position-Absolute "Como chegar" Popover */}
          <Reveal
            variant="fadeInBottom"
            delay={0.18}
            className="group relative flex min-h-80 flex-col justify-between rounded-[2.25rem] bg-earth-100/80 p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1 hover:bg-earth-100 sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.25rem]"
            >
              <svg
                viewBox="0 0 180 180"
                fill="none"
                className="absolute -right-10 -bottom-10 h-44 w-44 opacity-[0.11] text-earth-700 transition-transform duration-700 group-hover:rotate-12"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="68"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                />
                <circle cx="90" cy="90" r="38" stroke="currentColor" strokeWidth="1" />
                <path d="M90 12V168M12 90H168" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            <div className="relative z-10 space-y-5">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-earth-600/12 text-earth-700">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-washi/70 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-earth-700 uppercase">
                  {dict.visit.locationBadge}
                </span>
              </div>

              <h3 className="font-display text-4xl font-light text-moss-800">
                {dict.visit.locationTitle}
              </h3>

              <div className="flex items-start gap-2.5 text-justify text-sm leading-relaxed text-ink-soft sm:text-[15px] sm:leading-7">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-earth-600" aria-hidden="true" />
                <p>{dict.visit.locationAddressNote}</p>
              </div>
            </div>

            <div className="relative z-20 pt-7">
              <button
                type="button"
                onClick={() => setRoutesOpen((prev) => !prev)}
                aria-expanded={routesOpen}
                data-cursor={dict.visit.cursorRoutes}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-earth-600/90 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-washi uppercase transition hover:bg-earth-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-earth-600"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dict.visit.directionsButton}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    routesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {routesOpen ? (
                  <m.div
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-full left-0 z-30 mt-3 flex flex-wrap gap-2 rounded-2xl bg-washi/96 p-2.5 shadow-[0_18px_46px_rgba(42,55,31,0.16)] ring-1 ring-moss-500/12 backdrop-blur-xl"
                  >
                    <TrackedLink
                      href={locationCard.href}
                      analyticsKey={locationCard.analyticsKey}
                      className="inline-flex items-center gap-2 rounded-full bg-washi-sage/75 px-4 py-2 text-xs font-medium text-moss-800 transition hover:bg-moss-600 hover:text-washi"
                    >
                      <SocialIcon id="maps" className="h-4 w-4" />
                      <span>Google Maps</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </TrackedLink>

                    <TrackedLink
                      href={EXTERNAL_LINKS.track.waze}
                      analyticsKey="track.waze"
                      className="inline-flex items-center gap-2 rounded-full bg-washi-sage/75 px-4 py-2 text-xs font-medium text-moss-800 transition hover:bg-moss-600 hover:text-washi"
                    >
                      <SocialIcon id="waze" className="h-4 w-4" />
                      <span>Waze</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </TrackedLink>
                  </m.div>
                ) : null}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Práticas Fixas — full-width balanced base below the 2 right cards */}
          <Reveal
            variant="fadeInBottom"
            delay={0.22}
            className="rounded-[2.25rem] bg-washi-warm/80 p-7 backdrop-blur-md sm:col-span-2 sm:p-8"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 text-moss-700">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-moss-500/12">
                  <Flower2 className="h-4 w-4 text-moss-600" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium tracking-[0.2em] uppercase">
                  {dict.visit.fixedPracticesHeading}
                </span>
              </div>
              <span className="text-[11px] text-ink-muted">{dict.visit.fixedPracticesSub}</span>
            </div>

            <dl className="grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {dict.visit.fixedPractices.map((practice) => (
                <div
                  key={practice.day}
                  className="flex items-baseline justify-between gap-3 border-b border-moss-500/10 pb-3 text-xs sm:text-sm"
                >
                  <dt className="text-ink-soft">
                    {practice.href ? (
                      <Link
                        href={practice.href}
                        className="inline-flex items-center gap-1 font-medium text-moss-800 underline decoration-moss-500/40 underline-offset-4 transition hover:text-moss-600"
                      >
                        <span>{practice.day}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    ) : (
                      practice.day
                    )}
                  </dt>
                  <dd className="text-right font-medium text-moss-800">{practice.hours}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
