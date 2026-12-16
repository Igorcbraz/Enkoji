'use client'

import { ArrowUpRight, Film } from 'lucide-react'
import { useEffect, useRef } from 'react'

import reelYanBadachu from '@/assets/images/curated/reel-yan-badachu.jpg'
import templeTwilight from '@/assets/images/grid-footer-1.jpg'
import { SocialIcon } from '@/components/ui/SocialIcons'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { ZenVideoPlayer } from '@/components/ui/ZenVideoPlayer'
import { animateScrollTo } from '@/lib/smoothScroll'

const MOBILE_REEL_URL = 'https://www.instagram.com/p/C0ACbOpP-es/'

/**
 * Floating showcase directly beneath the Hero, tucked closely into the Hero's lower horizon.
 * Plain non-transformed container prevents Chromium's mobile OOPIF 50% iframe scale bug.
 * - Desktop: 16:9 Retreat immersion film (`Xnja9FNbN-w` starting at 5s) with custom Zen controls.
 * - Mobile: Plays local vertical MP4 (`/videos/enkoji-mobile.mp4`) natively in 9:14 portrait when
 *   present, or falls back cleanly to full-bleed custom-controlled playback + direct Reel link.
 */
export function HeroVideoShowcase() {
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let settleTimer: ReturnType<typeof setTimeout> | null = null
    let lastScrollY = window.scrollY
    let hasCenteredOnPass = false
    let isAutoCentering = false
    let cancelAnimation: (() => void) | null = null

    const onScroll = () => {
      if (isAutoCentering) return

      const currentY = window.scrollY
      const scrollingDown = currentY > lastScrollY
      lastScrollY = currentY

      const el = frameRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 900

      if (rect.top > vh * 0.85 || rect.bottom < vh * 0.15) {
        hasCenteredOnPass = false
        return
      }

      if (!scrollingDown || hasCenteredOnPass) return

      if (settleTimer) clearTimeout(settleTimer)
      settleTimer = setTimeout(() => {
        const latestRect = el.getBoundingClientRect()
        const navOffset = window.innerWidth < 768 ? 22 : 24
        const centerOffset = latestRect.top + latestRect.height / 2 - (vh / 2 + navOffset)

        if (
          latestRect.top < vh * 0.68 &&
          latestRect.bottom > vh * 0.32 &&
          Math.abs(centerOffset) > 32 &&
          Math.abs(centerOffset) < vh * 0.45
        ) {
          hasCenteredOnPass = true
          isAutoCentering = true
          const targetY = Math.max(0, window.scrollY + centerOffset)
          cancelAnimation = animateScrollTo(targetY, 760, () => {
            isAutoCentering = false
            lastScrollY = window.scrollY
          })
        }
      }, 140)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (settleTimer) clearTimeout(settleTimer)
      cancelAnimation?.()
    }
  }, [])

  return (
    <section
      aria-label="Filme de apresentação do Templo Enkoji"
      className="relative z-20 -mt-8 px-4 pb-6 sm:-mt-12 sm:px-12 lg:-mt-16 lg:pb-10"
    >
      {/* Plain div without transform or backdrop-filter so iframes always paint at true 100% */}
      <div ref={frameRef} className="mx-auto w-full max-w-6xl">
        <div className="overflow-hidden rounded-[1.85rem] bg-washi shadow-[0_28px_80px_rgba(42,55,31,0.14)] ring-1 ring-moss-500/12 sm:rounded-[2.5rem]">
          {/* Serene Zen Architectural Window Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-moss-500/10 bg-washi-warm px-4 py-3 sm:px-7 sm:py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-moss-600/12 text-moss-700">
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-medium tracking-[0.16em] text-moss-800 uppercase">
                Um Dia no Templo Enkoji
              </span>
              <span className="hidden rounded-full bg-moss-500/10 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.12em] text-moss-700 uppercase sm:inline-block">
                Meditação · Mata Atlântica
              </span>
            </div>

            <span className="text-[10px] font-medium tracking-[0.14em] text-earth-600 uppercase sm:text-[11px]">
              Filme · Retiro no Enkoji
            </span>
          </div>

          {/* Desktop Widescreen Cinema Frame (`Xnja9FNbN-w`, t=5s) */}
          <div className="hidden md:block">
            <ZenVideoPlayer
              youtubeId="Xnja9FNbN-w"
              startSeconds={5}
              poster={templeTwilight}
              posterAlt="Como é um Dia de Retiro no Templo Enkoji — Meditação, Yoga e Banho de Floresta"
              ctaTitle="Assistir à Experiência no Templo"
              ctaSubtitle="Como é um Dia de Retiro · Meditação, Yoga & Banho de Floresta"
              aspectClass="aspect-video"
              sizes="(max-width: 1280px) 92vw, 1120px"
            />
          </div>

          {/* Mobile Frame: native vertical 9:16 MP4 (/videos/enkoji-mobile.mp4) with 100% custom Zen controls */}
          <div className="md:hidden">
            <ZenVideoPlayer
              localVideoSrc="/videos/enkoji-mobile.mp4"
              youtubeId="Xnja9FNbN-w"
              startSeconds={5}
              poster={reelYanBadachu}
              posterAlt="Monge Kōhō em contemplação nos jardins do Templo Enkoji — filme de Yan Badachu e Ronaldo Rimondini"
              ctaTitle="Sentir o Templo Enkoji"
              ctaSubtitle="Filme vertical · 1 min"
              aspectClass="aspect-[9/16] max-h-[78svh]"
              localPlayingAspectClass="aspect-[9/16] max-h-[78svh]"
              playingAspectClass="aspect-video"
              sizes="96vw"
            />

            <div className="flex items-center justify-between gap-3 border-t border-moss-500/10 bg-washi-warm px-4 py-2.5 text-[11px] text-ink-soft">
              <span className="truncate">Vídeo: Yan Badachu · Drone: Ronaldo Rimondini</span>
              <TrackedLink
                href={MOBILE_REEL_URL}
                analyticsKey="hero.video.mobile.reel"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-moss-600/10 px-3 py-1 font-medium text-moss-800 transition hover:bg-moss-600 hover:text-washi"
              >
                <SocialIcon id="instagram" className="h-3 w-3" />
                <span>Ver Reel</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </TrackedLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
