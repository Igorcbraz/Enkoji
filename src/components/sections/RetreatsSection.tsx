import { ArrowUpRight, Compass, Flower2, MessageCircle, Music, Trees } from 'lucide-react'

import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { ZenActionButton } from '@/components/ui/ZenActionButton'
import { RETREATS_CONTENT } from '@/data/content'

function renderPillarIcon(id: string) {
  switch (id) {
    case 'zazen-kinhin':
      return <Flower2 className="h-5 w-5" aria-hidden="true" />
    case 'mindfulness':
      return <Compass className="h-5 w-5" aria-hidden="true" />
    case 'musicoterapia':
      return <Music className="h-5 w-5" aria-hidden="true" />
    default:
      return <Trees className="h-5 w-5" aria-hidden="true" />
  }
}

export function RetreatsSection() {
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

      <div className="relative z-10 mx-auto max-w-screen-2xl space-y-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <Reveal variant="fadeInTop">
              <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
                {RETREATS_CONTENT.badge}
              </p>
            </Reveal>

            <h2 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
              <SplitTextReveal text={RETREATS_CONTENT.title} />{' '}
              <span className="italic text-earth-500">
                <SplitTextReveal text={RETREATS_CONTENT.titleItalic} delay={0.14} />
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-justify text-sm leading-relaxed text-ink-soft sm:text-base sm:leading-7">
              <BlurTextReveal text={RETREATS_CONTENT.caption} />
            </p>
          </div>
        </div>

        {/* 4 Retreat Pillars */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RETREATS_CONTENT.pillars.map((pillar, idx) => (
            <Reveal
              key={pillar.id}
              variant="fadeInBottom"
              delay={0.06 * idx}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-7 backdrop-blur-md transition duration-500 hover:-translate-y-1 sm:p-8 ${
                idx % 2 === 0
                  ? 'bg-washi-sage/70 hover:bg-washi-sage'
                  : 'bg-earth-100/70 hover:bg-earth-100'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                      idx % 2 === 0
                        ? 'bg-moss-600/12 text-moss-700'
                        : 'bg-earth-600/12 text-earth-700'
                    }`}
                  >
                    {renderPillarIcon(pillar.id)}
                  </span>
                  <span className="rounded-full bg-washi/75 px-3 py-1 text-[10px] font-medium tracking-[0.16em] text-ink-muted uppercase">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="font-display text-3xl leading-tight font-light text-moss-800">
                  {pillar.title}
                </h3>

                <p className="text-justify text-sm leading-relaxed text-ink-soft">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Dual Conversion CTA Bar */}
        <Reveal
          variant="fadeInBottom"
          delay={0.18}
          className="flex flex-col items-start justify-between gap-6 rounded-[2.25rem] bg-washi-warm/85 p-7 backdrop-blur-md sm:flex-row sm:items-center sm:p-9"
        >
          <div className="space-y-1.5">
            <p className="text-xs font-medium tracking-[0.2em] text-moss-600 uppercase">
              Aberto a iniciantes e praticantes
            </p>
            <p className="font-display text-2xl font-light text-moss-800 sm:text-3xl">
              Reserve sua vaga na próxima imersão ou receba aviso de novas datas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <ZenActionButton
              href={RETREATS_CONTENT.primaryCtaHref}
              analyticsKey="retreats.prereserve"
              label={RETREATS_CONTENT.primaryCtaLabel}
              sublabel="lp.temploenkoji.org.br"
              cursorLabel="RETIROS"
              variant="moss"
            />

            <TrackedLink
              href={RETREATS_CONTENT.secondaryCtaHref}
              analyticsKey="retreats.waitlist.whatsapp"
              className="group inline-flex items-center gap-2.5 rounded-full bg-washi/85 px-5 py-3.5 text-xs font-medium tracking-[0.14em] text-moss-800 uppercase shadow-[0_8px_24px_rgba(42,55,31,0.06)] ring-1 ring-moss-500/15 transition duration-300 hover:bg-moss-600 hover:text-washi"
            >
              <MessageCircle className="h-4 w-4 text-moss-600 transition group-hover:text-washi" />
              <span>Lista de aviso</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </TrackedLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
