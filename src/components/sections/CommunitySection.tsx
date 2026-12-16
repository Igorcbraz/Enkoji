import { Feather } from 'lucide-react'

import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { AddressMap } from '@/components/ui/AddressMap'
import { SocialIcon } from '@/components/ui/SocialIcons'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { ZenActionButton } from '@/components/ui/ZenActionButton'
import { COMMUNITY_CONTENT } from '@/data/content'
import { SOCIAL_CHANNELS } from '@/data/links'

export function CommunitySection() {
  return (
    <section
      id={COMMUNITY_CONTENT.experienceId}
      className="relative scroll-mt-24 px-6 pt-24 pb-16 sm:px-12 lg:pt-36 lg:pb-24"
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

      <div className="relative z-10 mx-auto max-w-4xl space-y-12 text-center">
        <div className="space-y-5">
          <Reveal variant="fadeInTop">
            <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
              Encontro e Sangha
            </p>
          </Reveal>

          <h2 className="font-display text-5xl leading-[1.02] font-light text-moss-800 sm:text-6xl lg:text-7xl">
            <SplitTextReveal text="Quando sentir o chamado," className="justify-center" />{' '}
            <span className="italic text-earth-500">
              <SplitTextReveal
                text="o jardim estará aberto."
                delay={0.14}
                className="justify-center"
              />
            </span>
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
            <BlurTextReveal text={COMMUNITY_CONTENT.caption} />
          </p>
        </div>

        {/* Artisanal Crafted Testimonial CTA */}
        <Reveal variant="fadeInBottom" delay={0.18} className="flex justify-center">
          <ZenActionButton
            href={COMMUNITY_CONTENT.reviewCtaHref}
            analyticsKey={COMMUNITY_CONTENT.reviewAnalyticsKey}
            label={COMMUNITY_CONTENT.reviewCtaLabel}
            sublabel="Compartilhe como foi sua visita"
            cursorLabel="VIVÊNCIA"
            variant="earth"
            icon={
              <Feather className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-12" />
            }
          />
        </Reveal>

        {/* Fixed-Height Animated Location Sanctuary */}
        <Reveal variant="fadeInBottom" delay={0.24} className="pt-2">
          <AddressMap />
        </Reveal>

        {/* Unified Segmented Channel Bar BELOW Location */}
        <Reveal variant="fadeIn" delay={0.3} className="flex justify-center pt-2">
          <div
            aria-label="Canais oficiais do Templo Enkoji"
            className="grid w-full max-w-2xl grid-cols-4 overflow-hidden rounded-3xl bg-washi-sage/70 shadow-[0_14px_38px_rgba(42,55,31,0.08)] backdrop-blur-md sm:inline-flex sm:w-auto sm:max-w-none sm:rounded-full sm:divide-x sm:divide-moss-500/15"
          >
            {SOCIAL_CHANNELS.map((channel, index) => (
              <TrackedLink
                key={channel.id}
                href={channel.href}
                analyticsKey={channel.analyticsKey}
                aria-label={channel.label}
                title={channel.label}
                className={`group relative flex h-14 items-center justify-center px-5 text-moss-700 transition duration-300 hover:bg-moss-600 hover:text-washi focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-moss-600 sm:h-14 sm:px-6 ${
                  index % 4 !== 0 ? 'border-l border-moss-500/12 sm:border-l-0' : ''
                } ${index >= 4 ? 'border-t border-moss-500/12 sm:border-t-0' : ''}`}
              >
                <SocialIcon
                  id={channel.id}
                  className="h-5 w-5 transition-transform duration-300 group-hover:scale-110"
                />
              </TrackedLink>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
