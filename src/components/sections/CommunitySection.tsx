'use client'

import { ArrowUpRight, Feather } from 'lucide-react'

import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { AddressMap } from '@/components/ui/AddressMap'
import { SocialIcon } from '@/components/ui/SocialIcons'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { COMMUNITY_CONTENT } from '@/data/content'
import { SOCIAL_CHANNELS } from '@/data/links'
import { useI18n } from '@/i18n'

export function CommunitySection() {
  const { dict } = useI18n()

  return (
    <section
      id={COMMUNITY_CONTENT.experienceId}
      className="relative scroll-mt-24 px-6 pt-20 pb-16 sm:px-12 lg:pt-28 lg:pb-24"
    >
      {/* Feathered full-width mountain horizon & tranquil Enso arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_80%_75%_at_50%_45%,black_45%,transparent_100%)]"
      >
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          fill="none"
          className="absolute inset-x-0 top-12 h-72 w-full opacity-[0.065] text-earth-700"
        >
          <path
            d="M0 240C240 135 460 190 720 110C960 35 1200 155 1440 95"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="5 10"
          />
          <circle cx="720" cy="160" r="118" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl space-y-12">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <Reveal variant="fadeInTop">
            <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
              {dict.community.eyebrow}
            </p>
          </Reveal>

          <h2 className="font-display text-5xl leading-[1.02] font-light text-moss-800 sm:text-6xl lg:text-7xl">
            <SplitTextReveal text={dict.community.titlePrefix} className="justify-center" />{' '}
            <span className="italic text-earth-500">
              <SplitTextReveal
                text={dict.community.titleItalic}
                delay={0.14}
                className="justify-center"
              />
            </span>
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
            <BlurTextReveal text={dict.community.caption} />
          </p>
        </div>

        {/* Crisp Shoji-Proportioned Unified 2-Column Sanctuary Console (no overly bubbly corners) */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-moss-500/12 shadow-[0_22px_64px_rgba(42,55,31,0.08)] ring-1 ring-moss-500/12 lg:grid-cols-12">
          {/* Left Wing: Fixed-Height Interactive Map Sanctuary (no transform/backdrop-blur ancestor for clean iframe) */}
          <div className="bg-washi-warm lg:col-span-7">
            <AddressMap className="h-[330px] rounded-none shadow-none sm:h-[390px] lg:h-full lg:min-h-[410px]" />
          </div>

          {/* Right Wing: Testimonial Invite + Integrated 6-Channel Bar */}
          <div className="flex flex-col justify-between gap-8 bg-washi p-6 text-left sm:p-9 lg:col-span-5">
            <div className="space-y-5">
              <div className="space-y-2.5">
                <p className="text-[11px] font-medium tracking-[0.2em] text-moss-600 uppercase">
                  {dict.community.voiceEyebrow}
                </p>
                <h3 className="font-display text-3xl leading-tight font-light text-moss-800 sm:text-4xl">
                  {dict.community.visitedHeading}
                </h3>
                <p className="text-justify text-sm leading-relaxed text-ink-soft">
                  {dict.community.visitedBody}
                </p>
              </div>

              {/* Moss-Green button with crisp architectural corner & constant color on hover */}
              <div>
                <TrackedLink
                  href={COMMUNITY_CONTENT.reviewCtaHref}
                  analyticsKey={COMMUNITY_CONTENT.reviewAnalyticsKey}
                  data-cursor={dict.community.cursorExperience}
                  className="group inline-flex w-full items-center justify-between gap-4 rounded-xl bg-moss-600 px-5 py-4 text-washi shadow-[0_14px_34px_rgba(66,84,49,0.22)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss-600"
                >
                  <span className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-washi/14 text-washi">
                      <Feather
                        className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-12"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="flex flex-col text-left">
                      <span className="text-xs font-medium tracking-[0.14em] uppercase">
                        {dict.community.reviewCta}
                      </span>
                      <span className="text-[11px] text-washi/78">{dict.community.reviewSub}</span>
                    </span>
                  </span>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </TrackedLink>
              </div>
            </div>

            {/* Integrated 6-Channel Official Bar — architectural straight geometry */}
            <div className="space-y-3 border-t border-moss-500/12 pt-6">
              <p className="text-[10px] font-medium tracking-[0.2em] text-ink-muted uppercase">
                {dict.community.officialChannelsHeading}
              </p>

              <div
                aria-label={dict.community.officialChannelsAria}
                className="grid grid-cols-6 overflow-hidden rounded-xl bg-washi-sage/60 ring-1 ring-moss-500/12 divide-x divide-moss-500/12"
              >
                {SOCIAL_CHANNELS.map((channel) => {
                  const label = dict.community.channelLabels[channel.id] ?? channel.label
                  return (
                    <TrackedLink
                      key={channel.id}
                      href={channel.href}
                      analyticsKey={channel.analyticsKey}
                      aria-label={label}
                      title={label}
                      className="group relative flex h-12 items-center justify-center text-moss-700 transition duration-300 hover:bg-moss-600 hover:text-washi focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-moss-600"
                    >
                      <SocialIcon
                        id={channel.id}
                        className="h-4.5 w-4.5 transition-transform duration-300 group-hover:scale-110"
                      />
                    </TrackedLink>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
