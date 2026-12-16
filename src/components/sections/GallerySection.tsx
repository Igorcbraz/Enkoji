'use client'

import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import Image, { type StaticImageData } from 'next/image'
import { useCallback, useEffect, useState } from 'react'

import altarCeremony from '@/assets/images/background.png'
import templeTwilight from '@/assets/images/carrousel1.jpg'
import diversidade from '@/assets/images/curated/diversidade-1.jpg'
import japaoToshoji from '@/assets/images/curated/japao-toshoji.jpg'
import retiroGrupo from '@/assets/images/curated/retiro-grupo.jpg'
import sakuraFachada from '@/assets/images/curated/sakura-fachada.jpg'
import buddhaBronze from '@/assets/images/grid-footer-1.jpg'
import sakuraTunnel from '@/assets/images/grid-footer-2.jpg'
import templeFront from '@/assets/images/grid-footer-3.jpg'
import { ParallaxFrame } from '@/components/motion/ParallaxFrame'
import { Reveal } from '@/components/motion/Reveal'
import { COMMUNITY_CONTENT, type GalleryImageKey } from '@/data/content'
import { useI18n } from '@/i18n'

const GALLERY_IMAGES: Record<GalleryImageKey, StaticImageData> = {
  sakuraFachada,
  buddhaBronze,
  japaoToshoji,
  diversidade,
  retiroGrupo,
  templeFront,
  templeTwilight,
  sakuraTunnel,
  altarCeremony,
}

const BENTO_CLASSES: Record<GalleryImageKey, string> = {
  sakuraFachada: 'md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto md:h-full',
  buddhaBronze: 'md:col-span-5 md:row-span-2 aspect-[4/5] md:aspect-auto md:h-full',
  japaoToshoji: 'md:col-span-6 md:row-span-1 aspect-[16/10] md:aspect-auto md:h-full',
  diversidade: 'md:col-span-3 md:row-span-1 aspect-[4/5] md:aspect-auto md:h-full',
  retiroGrupo: 'md:col-span-3 md:row-span-1 aspect-[4/5] md:aspect-auto md:h-full',
  templeFront: 'md:col-span-5 md:row-span-1 aspect-[16/10] md:aspect-auto md:h-full',
  templeTwilight: 'md:col-span-7 md:row-span-1 aspect-[16/10] md:aspect-auto md:h-full',
  sakuraTunnel: 'md:col-span-5 md:row-span-1 aspect-[16/10] md:aspect-auto md:h-full',
  altarCeremony: 'md:col-span-7 md:row-span-1 aspect-[16/10] md:aspect-auto md:h-full',
}

export function GallerySection() {
  const { dict } = useI18n()
  const plates = dict.gallery.plates
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const handleClose = useCallback(() => setActiveIndex(null), [])
  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + plates.length) % plates.length))
  }, [plates.length])
  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % plates.length))
  }, [plates.length])

  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleClose()
      if (event.key === 'ArrowLeft') handlePrev()
      if (event.key === 'ArrowRight') handleNext()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, handleClose, handlePrev, handleNext])

  const activePlate = activeIndex !== null ? plates[activeIndex] : null

  return (
    <section
      id={COMMUNITY_CONTENT.galleryId}
      aria-label={dict.gallery.ariaSection}
      className="relative scroll-mt-24 px-6 py-20 sm:px-12 lg:py-28"
    >
      {/* Soft feathered kumo clouds behind album */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_85%_75%_at_50%_50%,black_45%,transparent_100%)]"
      >
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          fill="none"
          className="absolute inset-x-0 top-10 h-44 w-full opacity-[0.06] text-moss-700"
        >
          <path
            d="M0 160C240 90 480 190 740 115C980 45 1210 145 1440 95"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="5 10"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-screen-2xl space-y-8">
        <Reveal variant="fadeIn" className="flex items-center justify-between gap-4">
          <p className="text-xs tracking-[0.22em] text-ink-muted uppercase">
            {dict.gallery.eyebrow}
          </p>
          <span aria-hidden="true" className="hidden h-px grow bg-moss-500/15 sm:block" />
        </Reveal>

        {/* Clean, Tight 9-Plate Bento Grid — zero empty gaps */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:auto-rows-[245px] md:grid-cols-12 lg:auto-rows-[275px]">
          {plates.map((plate, index) => (
            <Reveal
              key={plate.id}
              variant="fadeInBottom"
              delay={Math.min(index * 0.04, 0.28)}
              className={BENTO_CLASSES[plate.imageKey]}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                data-cursor={dict.gallery.cursorView}
                aria-label={`${dict.gallery.ariaEnlargePrefix} ${plate.title}`}
                className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-[1.75rem] shadow-[0_18px_46px_rgba(42,55,31,0.12)] transition-shadow duration-500 hover:shadow-[0_28px_68px_rgba(42,55,31,0.19)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss-600"
              >
                <ParallaxFrame className="h-full w-full" intensity={14}>
                  <Image
                    src={GALLERY_IMAGES[plate.imageKey]}
                    alt={plate.alt}
                    placeholder="blur"
                    sizes="(max-width: 768px) 94vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </ParallaxFrame>

                {/* Subtle caption fades in quietly on hover */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-moss-950/80 via-moss-950/25 to-transparent px-5 pt-12 pb-4 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <p className="font-display text-2xl font-light text-washi">{plate.title}</p>
                  {plate.credit ? (
                    <p className="text-[11px] text-washi/75">{plate.credit}</p>
                  ) : null}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Serene Frosted Washi Lightbox */}
      <AnimatePresence>
        {activePlate && activeIndex !== null ? (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={`${dict.gallery.ariaDialogPrefix} ${activePlate.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={handleClose}
            className="fixed inset-0 z-100 flex items-center justify-center bg-moss-900/80 p-4 backdrop-blur-xl sm:p-8"
          >
            <m.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col gap-4 rounded-[2rem] bg-washi p-5 shadow-2xl sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-display text-2xl font-light text-moss-900">
                    {activePlate.title}
                  </p>
                  {activePlate.credit ? (
                    <p className="text-xs text-ink-muted">{activePlate.credit}</p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={dict.gallery.ariaClose}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-moss-500/10 text-moss-800 transition hover:bg-moss-500/20"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-washi-warm">
                <Image
                  src={GALLERY_IMAGES[activePlate.imageKey]}
                  alt={activePlate.alt}
                  fill
                  sizes="(max-width: 1280px) 92vw, 1024px"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-2xl text-sm text-ink-soft">{activePlate.subtitle}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={dict.gallery.ariaPrev}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-moss-500/10 text-moss-800 transition hover:bg-moss-500/20"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={dict.gallery.ariaNext}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-moss-500/10 text-moss-800 transition hover:bg-moss-500/20"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
