'use client'

import {
  ArrowUpRight,
  Camera,
  Compass,
  Film,
  HeartHandshake,
  Landmark,
  Newspaper,
  Play,
  Tv,
} from 'lucide-react'
import Image, { type StaticImageData } from 'next/image'
import { type PointerEvent, useEffect, useRef } from 'react'

import altarCeremony from '@/assets/images/carrousel2.jpg'
import diversidade from '@/assets/images/curated/diversidade-1.jpg'
import globoSp1 from '@/assets/images/curated/globo-sp1.jpg'
import reelYanBadachu from '@/assets/images/curated/reel-yan-badachu.jpg'
import sakuraFachada from '@/assets/images/curated/sakura-fachada.jpg'
import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { SocialIcon } from '@/components/ui/SocialIcons'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { ZenVideoPlayer } from '@/components/ui/ZenVideoPlayer'
import { type CreatorSpotlight, MEDIA_CONTENT, type PartnerBadgeKind } from '@/data/media'
import { useI18n } from '@/i18n'

const THUMBNAILS: Record<CreatorSpotlight['thumbnailKey'], StaticImageData> = {
  globoSp1,
  reelYanBadachu,
  sakuraFachada,
  diversidade,
}

function PartnerEmblem({ kind }: { kind: PartnerBadgeKind }) {
  switch (kind) {
    case 'tv':
      return <Tv className="h-4 w-4" aria-hidden="true" />
    case 'video':
      return <Film className="h-4 w-4" aria-hidden="true" />
    case 'camera':
      return <Camera className="h-4 w-4" aria-hidden="true" />
    case 'compass':
      return <Compass className="h-4 w-4" aria-hidden="true" />
    case 'newspaper':
      return <Newspaper className="h-4 w-4" aria-hidden="true" />
    case 'landmark':
      return <Landmark className="h-4 w-4" aria-hidden="true" />
    case 'youtube':
      return <SocialIcon id="youtube" className="h-4 w-4" />
    default:
      return <SocialIcon id="instagram" className="h-4 w-4" />
  }
}

export function MediaSection() {
  const { dict } = useI18n()
  const featured = MEDIA_CONTENT.featuredCreatorVideo
  const marqueeTrackRef = useRef<HTMLDivElement>(null)
  const pausedRef = useRef(false)
  const offsetPxRef = useRef(0)
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startOffset: number
    moved: boolean
  } | null>(null)

  // Continuous auto-scrolling + scroll-accelerated + pointer-draggable partner gratitude strip
  useEffect(() => {
    let rafId = 0
    let isVisible = false
    let lastTime = performance.now()
    let lastScrollY = window.scrollY
    let scrollBoost = 0

    const onScroll = () => {
      const nextY = window.scrollY
      const delta = Math.abs(nextY - lastScrollY)
      lastScrollY = nextY
      if (isVisible) {
        scrollBoost = Math.min(220, scrollBoost + delta * 1.4)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    const animate = (now: number) => {
      if (!isVisible) {
        rafId = 0
        return
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const track = marqueeTrackRef.current
      if (track) {
        const halfWidth = track.scrollWidth / 2
        if (halfWidth > 0) {
          if (!dragRef.current) {
            const baseSpeed = pausedRef.current ? 0 : 42
            const totalSpeed = baseSpeed + (pausedRef.current ? 0 : scrollBoost)
            offsetPxRef.current = (offsetPxRef.current + totalSpeed * dt + halfWidth) % halfWidth
          } else {
            offsetPxRef.current = ((offsetPxRef.current % halfWidth) + halfWidth) % halfWidth
          }
          track.style.transform = `translate3d(-${offsetPxRef.current.toFixed(2)}px, 0, 0)`
        }
      }

      scrollBoost *= Math.exp(-5 * dt)
      rafId = window.requestAnimationFrame(animate)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const nextVisible = Boolean(entries[0]?.isIntersecting)
        if (nextVisible === isVisible) return
        isVisible = nextVisible
        if (isVisible && !rafId) {
          lastTime = performance.now()
          rafId = window.requestAnimationFrame(animate)
        }
      },
      { rootMargin: '240px 0px' }
    )

    if (marqueeTrackRef.current) observer.observe(marqueeTrackRef.current)

    return () => {
      observer.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const handleMarqueeDown = (event: PointerEvent<HTMLDivElement>) => {
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetPxRef.current,
      moved: false,
    }
  }

  const handleMarqueeMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const dx = event.clientX - drag.startX
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (drag.moved) {
      offsetPxRef.current = drag.startOffset - dx
    }
  }

  const handleMarqueeUp = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    dragRef.current = null
  }

  const partnerTrack = [...MEDIA_CONTENT.communityCredits, ...MEDIA_CONTENT.communityCredits]

  return (
    <section
      id={MEDIA_CONTENT.id}
      className="relative scroll-mt-24 overflow-x-clip pt-20 pb-6 lg:pt-28 lg:pb-10"
    >
      <div className="relative z-10 mx-auto max-w-screen-2xl space-y-12 px-6 sm:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <Reveal variant="fadeInTop">
              <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
                <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{dict.media.badge}</span>
              </p>
            </Reveal>

            <h2 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
              <SplitTextReveal text={dict.media.title} />{' '}
              <span className="italic text-earth-500">
                <SplitTextReveal text={dict.media.titleItalic} delay={0.14} />
              </span>
            </h2>

            <p className="max-w-xl text-justify text-sm leading-relaxed text-ink-soft sm:text-base">
              <BlurTextReveal text={dict.media.caption} />
            </p>
          </div>

          <Reveal variant="fadeInBottom">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-washi-sage/75 px-4 py-2 text-[11px] font-medium tracking-[0.1em] text-moss-800">
              <Compass className="h-3.5 w-3.5 shrink-0 text-moss-600" aria-hidden="true" />
              <span>{dict.media.tourismBadge}</span>
            </span>
          </Reveal>
        </div>

        {/* Main Grid: Featured Third-Party Documentary (plain div — zero transform/backdrop-blur ancestor so mobile iframe renders 100% full-bleed) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between overflow-hidden rounded-[2rem] bg-washi-warm shadow-[0_22px_60px_rgba(42,55,31,0.09)] lg:col-span-7">
            <ZenVideoPlayer
              youtubeId={featured.youtubeId}
              poster={altarCeremony}
              posterAlt={dict.media.featured.title}
              ctaTitle={dict.media.featured.ctaTitle}
              ctaSubtitle={dict.media.featured.ctaSubtitle}
              badgeText={dict.media.featured.badgeText}
              aspectClass="aspect-video"
              sizes="(max-width: 1024px) 96vw, 56vw"
            />

            <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
              <div className="space-y-2">
                <p className="text-[11px] font-medium tracking-[0.18em] text-earth-600 uppercase">
                  {dict.media.featured.creditLabel}
                </p>
                <h3 className="font-display text-3xl leading-tight font-light text-moss-800">
                  {dict.media.featured.title}
                </h3>
                <p className="text-justify text-sm leading-relaxed text-ink-soft">
                  {dict.media.featured.subtitle}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <TrackedLink
                  href={featured.creatorHref}
                  analyticsKey="media.creator.meuretiro"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-moss-600/95 px-5 py-3 text-center text-xs font-medium tracking-[0.14em] text-washi uppercase transition hover:bg-moss-700 sm:w-auto"
                >
                  <span>{dict.media.featured.creatorCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </TrackedLink>

                <TrackedLink
                  href={featured.youtubeChannelHref}
                  analyticsKey="media.youtube.channel"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-washi/90 px-5 py-3 text-center text-xs font-medium tracking-[0.14em] text-moss-800 uppercase ring-1 ring-moss-500/15 transition hover:bg-moss-600 hover:text-washi sm:w-auto"
                >
                  <SocialIcon id="youtube" className="h-3.5 w-3.5 shrink-0" />
                  <span>{dict.media.featured.youtubeCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </TrackedLink>
              </div>
            </div>
          </div>

          {/* 4 Featured Creator & Press Spotlights */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {dict.media.spotlights.map((item, idx) => (
              <Reveal key={item.id} variant="fadeInBottom" delay={0.06 * idx}>
                <TrackedLink
                  href={item.href}
                  analyticsKey={`media.credit.${item.id}`}
                  data-cursor={dict.media.cursorCredit}
                  className="group relative flex h-full items-center gap-4 overflow-hidden rounded-[1.75rem] bg-washi-sage/65 p-3.5 backdrop-blur-md transition duration-500 hover:-translate-y-0.5 hover:bg-washi-sage"
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl shadow-[0_10px_24px_rgba(42,55,31,0.14)]">
                    <Image
                      src={THUMBNAILS[item.thumbnailKey]}
                      alt={`${item.title} — ${item.creatorName}`}
                      placeholder="blur"
                      sizes="110px"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-moss-950/20">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-washi/90 text-moss-800 transition group-hover:scale-110">
                        <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-1 pr-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.14em] text-earth-700 uppercase">
                        <SocialIcon id={item.platform} className="h-3 w-3" />
                        <span>{item.category}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-moss-600 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="truncate font-display text-xl leading-tight font-medium text-moss-800 sm:text-2xl">
                      {item.creatorName}
                    </h3>

                    <p className="line-clamp-2 text-xs leading-relaxed text-ink-soft">
                      {item.summary}
                    </p>
                  </div>
                </TrackedLink>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Single-Line Draggable + Auto-Scrolling + Scroll-Accelerated Partner Gratitude Strip */}
      <div className="relative z-10 mt-10 space-y-4">
        <div className="mx-auto max-w-screen-2xl px-6 sm:px-12">
          <p className="text-center text-[11px] font-medium tracking-[0.22em] text-ink-muted uppercase sm:text-left">
            {dict.media.partnersHeading}
          </p>
        </div>

        <div
          onMouseEnter={() => {
            pausedRef.current = true
          }}
          onMouseLeave={() => {
            pausedRef.current = false
          }}
          onPointerDown={handleMarqueeDown}
          onPointerMove={handleMarqueeMove}
          onPointerUp={handleMarqueeUp}
          onPointerCancel={handleMarqueeUp}
          className="relative cursor-grab touch-pan-y overflow-hidden py-2 select-none active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)]"
        >
          <div
            ref={marqueeTrackRef}
            className="flex w-max items-center gap-4 will-change-transform"
          >
            {partnerTrack.map((credit, idx) => (
              <TrackedLink
                key={`${credit.name}-${idx}`}
                href={credit.href}
                analyticsKey={`media.partner.${credit.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={(e) => {
                  if (dragRef.current?.moved) e.preventDefault()
                }}
                draggable={false}
                className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-washi-warm/80 py-2.5 pr-5 pl-3 text-moss-800 ring-1 ring-moss-500/10 backdrop-blur-sm transition duration-300 hover:bg-moss-600 hover:text-washi"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-moss-600/10 text-moss-700 transition group-hover:bg-washi/15 group-hover:text-washi">
                  <PartnerEmblem kind={credit.iconKind} />
                </span>
                <span className="flex flex-col text-left">
                  <span className="text-xs leading-tight font-semibold tracking-[0.02em]">
                    {credit.name}
                  </span>
                  <span className="text-[10px] leading-tight text-ink-muted group-hover:text-washi/80">
                    {dict.media.partnerRoles[credit.name] ?? credit.role}
                  </span>
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 opacity-50 transition group-hover:opacity-100"
                  aria-hidden="true"
                />
              </TrackedLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
