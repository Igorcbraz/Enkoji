'use client'

import { ArrowDown, Flower2, MapPin } from 'lucide-react'
import type { MouseEvent } from 'react'

import { HeroArtwork } from '@/components/experience/HeroArtwork'
import { HeroStage } from '@/components/experience/HeroStage'
import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { ZenActionButton } from '@/components/ui/ZenActionButton'
import { HERO_CONTENT } from '@/data/content'
import { useI18n } from '@/i18n'
import { smoothScrollToHash } from '@/lib/smoothScroll'

export function HeroSection() {
  const { dict } = useI18n()

  const handleVisitClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    smoothScrollToHash(HERO_CONTENT.primaryCtaHref)
  }

  return (
    <section className="relative flex min-h-svh flex-col justify-center overflow-x-clip pt-28 pb-16 sm:pt-32 lg:pt-32 lg:pb-20">
      {/* Seamless Alpha-Faded Light WebGL Mist + Moss-Green 3D Enso */}
      <HeroStage />

      {/* Full-Width Feathered Serra Horizon & Subtle Stone Lantern — zero hard cut-offs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,black_74%,transparent_100%)]"
      >
        {/* Seamless full-width misty serra silhouette spanning 100% horizontally */}
        <svg
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
          fill="none"
          className="absolute inset-x-0 bottom-0 h-[34vh] w-full opacity-[0.065] text-moss-700 [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)]"
        >
          <path
            d="M0 245C190 175 340 135 540 185C720 230 890 110 1120 155C1270 184 1365 148 1440 130V280H0V245Z"
            fill="currentColor"
          />
          <path
            d="M0 220C240 155 460 215 710 150C950 88 1190 165 1440 115"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="4 10"
          />
        </svg>

        {/* Subtle Stone Toro Lantern silhouette tucked softly far-left */}
        <svg
          viewBox="0 0 120 220"
          fill="none"
          className="absolute bottom-14 left-6 hidden h-44 w-auto opacity-[0.065] text-earth-700 [mask-image:linear-gradient(to_bottom,black_0%,black_75%,transparent_100%)] xl:block"
        >
          <path
            d="M60 14L66 26C82 32 96 42 106 50H14C24 42 38 32 54 26L60 14Z"
            fill="currentColor"
          />
          <rect x="34" y="54" width="52" height="36" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M46 54V90M74 54V90M34 72H86" stroke="currentColor" strokeWidth="1.2" />
          <path d="M24 94H96L86 108H34L24 94Z" fill="currentColor" />
          <rect x="46" y="108" width="28" height="72" fill="currentColor" opacity="0.85" />
          <path d="M22 184H98L108 206H12L22 184Z" fill="currentColor" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-screen-2xl grid-cols-1 items-center gap-14 px-6 py-4 sm:px-12 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-4 sm:space-y-6 lg:col-span-7">
          {/* Differentiated Tactile Icon Badges — single line on mobile */}
          <Reveal
            variant="fadeInTop"
            immediate
            className="flex flex-nowrap items-center gap-2 sm:gap-2.5"
          >
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-moss-500/12 px-3 py-1 text-[10px] font-medium tracking-[0.1em] whitespace-nowrap text-moss-700 uppercase backdrop-blur-xs sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.14em]">
              <Flower2 className="h-3 w-3 text-moss-600 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span>{dict.hero.badgeZen}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-earth-500/12 px-3 py-1 text-[10px] font-medium tracking-[0.08em] whitespace-nowrap text-earth-700 uppercase backdrop-blur-xs sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-[11px] sm:tracking-[0.12em]">
              <MapPin className="h-3 w-3 text-earth-600 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span>{dict.hero.badgeLocation}</span>
            </span>
          </Reveal>

          <div className="space-y-1.5 sm:space-y-3">
            {/* Optical left nudge (-ml) balances Kaushan Script's rightward slant */}
            <h1 className="-ml-1 font-brush text-[clamp(3.3rem,8.4vw,7.4rem)] leading-[1.04] text-moss-700 sm:-ml-2.5 lg:-ml-3.5">
              <SplitTextReveal text={dict.hero.title} immediate delay={0.08} />
            </h1>
            <p className="font-display text-[clamp(1.5rem,3vw,2.65rem)] leading-snug font-light italic text-earth-500">
              <SplitTextReveal text={dict.hero.subtitleItalic} immediate delay={0.22} />
            </p>
          </div>

          <p className="max-w-lg text-justify text-sm leading-relaxed text-ink-soft sm:text-base sm:leading-7">
            <BlurTextReveal text={dict.hero.description} immediate delay={0.32} />
          </p>

          <Reveal
            variant="fadeInBottom"
            delay={0.44}
            immediate
            className="flex flex-nowrap items-center gap-3.5 pt-1 sm:gap-6 sm:pt-2"
          >
            <ZenActionButton
              href={HERO_CONTENT.secondaryCtaHref}
              analyticsKey={HERO_CONTENT.secondaryCtaAnalyticsKey}
              label={dict.hero.secondaryCta}
              sublabel={dict.hero.secondaryCtaSublabel}
              cursorLabel={dict.hero.cursorSangha}
              variant="moss"
            />

            <a
              href={HERO_CONTENT.primaryCtaHref}
              onClick={handleVisitClick}
              data-cursor={dict.hero.cursorVisit}
              className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-medium tracking-[0.14em] whitespace-nowrap text-moss-700 uppercase transition hover:text-earth-600 sm:gap-2.5 sm:text-xs sm:tracking-[0.18em]"
            >
              <span>{dict.hero.primaryCta}</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-moss-500/10 transition group-hover:bg-moss-500/20 sm:h-8 sm:w-8">
                <ArrowDown
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </Reveal>
        </div>

        {/* Artistic Painted-Canvas Temple Scroll — painted immediately for instant LCP */}
        <div className="lg:col-span-5">
          <HeroArtwork />
        </div>
      </div>
    </section>
  )
}
