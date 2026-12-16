'use client'

import { ArrowUpRight, Compass, Play } from 'lucide-react'
import Image, { type StaticImageData } from 'next/image'
import { useState } from 'react'

import templeFront from '@/assets/images/carrousel1.jpg'
import altarCeremony from '@/assets/images/carrousel2.jpg'
import templeTwilight from '@/assets/images/grid-footer-1.jpg'
import buddhaBronze from '@/assets/images/grid-footer-2.jpg'
import sakuraTunnel from '@/assets/images/grid-footer-3.jpg'
import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { SocialIcon } from '@/components/ui/SocialIcons'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { EXTERNAL_LINKS } from '@/data/links'
import { MEDIA_CONTENT } from '@/data/media'

const THUMBNAILS: Record<
  'templeTwilight' | 'altarCeremony' | 'templeFront' | 'sakuraTunnel' | 'buddhaBronze',
  StaticImageData
> = {
  templeTwilight,
  altarCeremony,
  templeFront,
  sakuraTunnel,
  buddhaBronze,
}

export function MediaSection() {
  const [playingInline, setPlayingInline] = useState(false)
  const featured = MEDIA_CONTENT.featuredVideo
  const featuredThumb = THUMBNAILS[featured.thumbnailKey]

  return (
    <section id={MEDIA_CONTENT.id} className="relative scroll-mt-24 px-6 py-24 sm:px-12 lg:py-36">
      <div className="relative z-10 mx-auto max-w-screen-2xl space-y-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <Reveal variant="fadeInTop">
              <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
                {MEDIA_CONTENT.badge}
              </p>
            </Reveal>

            <h2 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
              <SplitTextReveal text={MEDIA_CONTENT.title} />{' '}
              <span className="italic text-earth-500">
                <SplitTextReveal text={MEDIA_CONTENT.titleItalic} delay={0.14} />
              </span>
            </h2>

            <p className="max-w-xl text-justify text-sm leading-relaxed text-ink-soft sm:text-base">
              <BlurTextReveal text={MEDIA_CONTENT.caption} />
            </p>
          </div>

          <Reveal variant="fadeInBottom">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-washi-sage/75 px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-moss-800">
              <Compass className="h-3.5 w-3.5 text-moss-600" aria-hidden="true" />
              <span>{MEDIA_CONTENT.tourismBadge}</span>
            </span>
          </Reveal>
        </div>

        {/* Main Grid: Featured YouTube Stage (7 cols) + 3 Vertical Instagram Reels (5 cols) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Featured YouTube Stage (Lite Embed when youtubeId is set) */}
          <Reveal
            variant="fadeInBottom"
            className="flex flex-col justify-between overflow-hidden rounded-[2.25rem] bg-washi-warm/85 shadow-[0_22px_60px_rgba(42,55,31,0.09)] lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-moss-950">
              {playingInline && featured.youtubeId ? (
                <iframe
                  title={featured.title}
                  src={`https://www.youtube-nocookie.com/embed/${featured.youtubeId}?autoplay=1&rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <>
                  <Image
                    src={featuredThumb}
                    alt={featured.title}
                    placeholder="blur"
                    sizes="(max-width: 1024px) 94vw, 56vw"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-moss-950/70 via-moss-950/20 to-transparent" />

                  <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-washi/90 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-moss-800 uppercase backdrop-blur-md">
                    <SocialIcon id="youtube" className="h-3.5 w-3.5 text-moss-700" />
                    <span>{featured.duration}</span>
                  </div>

                  {featured.youtubeId ? (
                    <button
                      type="button"
                      onClick={() => setPlayingInline(true)}
                      aria-label={`Assistir vídeo: ${featured.title}`}
                      data-cursor="ASSISTIR"
                      className="group absolute inset-0 flex cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-washi"
                    >
                      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-washi/92 text-moss-800 shadow-[0_18px_45px_rgba(20,30,15,0.35)] backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:bg-moss-600 group-hover:text-washi">
                        <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                      </span>
                    </button>
                  ) : (
                    <TrackedLink
                      href={featured.href}
                      analyticsKey="media.youtube.featured"
                      aria-label={`Abrir canal oficial no YouTube: ${featured.title}`}
                      data-cursor="YOUTUBE"
                      className="group absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-washi/92 text-moss-800 shadow-[0_18px_45px_rgba(20,30,15,0.35)] backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:bg-moss-600 group-hover:text-washi">
                        <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                      </span>
                    </TrackedLink>
                  )}
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-4 p-7 sm:flex-row sm:items-center sm:p-8">
              <div className="space-y-1.5">
                <p className="text-[11px] font-medium tracking-[0.18em] text-earth-600 uppercase">
                  {featured.channelLabel}
                </p>
                <h3 className="font-display text-3xl leading-tight font-light text-moss-800">
                  {featured.title}
                </h3>
                <p className="max-w-lg text-sm leading-relaxed text-ink-soft">
                  {featured.subtitle}
                </p>
              </div>

              <TrackedLink
                href={EXTERNAL_LINKS.socialMedia.youtube}
                analyticsKey="media.youtube.channel"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-moss-600/95 px-5 py-3 text-xs font-medium tracking-[0.14em] text-washi uppercase transition hover:bg-moss-700"
              >
                <span>Ver canal</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </TrackedLink>
            </div>
          </Reveal>

          {/* 3 Vertical Instagram Reels / Visitor Story Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {MEDIA_CONTENT.visitorReels.map((reel, idx) => (
              <Reveal key={reel.id} variant="fadeInBottom" delay={0.08 * idx}>
                <TrackedLink
                  href={reel.href}
                  analyticsKey={`media.reel.${reel.id}`}
                  data-cursor="REELS"
                  className="group relative flex h-full min-h-[156px] items-center gap-5 overflow-hidden rounded-[1.85rem] bg-washi-sage/65 p-4 backdrop-blur-md transition duration-500 hover:-translate-y-0.5 hover:bg-washi-sage"
                >
                  <div className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden rounded-2xl shadow-[0_10px_24px_rgba(42,55,31,0.14)]">
                    <Image
                      src={THUMBNAILS[reel.thumbnailKey]}
                      alt={reel.title}
                      placeholder="blur"
                      sizes="110px"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-moss-950/25">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-washi/90 text-moss-800 transition group-hover:scale-110">
                        <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 py-1 pr-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.16em] text-earth-700 uppercase">
                        <SocialIcon id="instagram" className="h-3 w-3" />
                        <span>{reel.category}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-moss-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="font-display text-2xl leading-tight font-light text-moss-800">
                      {reel.title}
                    </h3>

                    <p className="line-clamp-2 text-xs leading-relaxed text-ink-soft">
                      {reel.quote}
                    </p>
                  </div>
                </TrackedLink>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
