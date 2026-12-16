'use client'

import { ArrowUpRight, Camera, ChevronLeft, ChevronRight, Quote, Star, X } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { type PointerEvent, useEffect, useRef, useState } from 'react'

import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { SocialIcon } from '@/components/ui/SocialIcons'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { EXTERNAL_LINKS } from '@/data/links'
import { DEFAULT_RATING_SUMMARY, type TempleReview } from '@/data/reviews'
import { formatTemplate, useI18n } from '@/i18n'

interface ReviewsSectionProps {
  rating: number
  reviewCount: number
  reviews: readonly TempleReview[]
}

function ReviewCard({
  review,
  onSelect,
  wasDragged,
}: {
  review: TempleReview
  onSelect: (review: TempleReview) => void
  wasDragged: () => boolean
}) {
  const { dict } = useI18n()
  const localized = dict.reviews.items[review.id]
  const text = localized?.text ?? review.text
  const context = localized?.context ?? review.context
  const relativeTime = localized?.relativeTime ?? review.relativeTime
  const photos = review.visitorPhotos ?? []
  const coverPhoto = photos[0] ?? null

  return (
    <article className="group relative flex w-[290px] shrink-0 flex-col overflow-hidden rounded-[1.85rem] bg-washi-warm/74 shadow-[0_8px_28px_rgba(42,55,31,0.045)] ring-1 ring-moss-500/8 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-washi-warm/95 hover:shadow-[0_14px_38px_rgba(42,55,31,0.09)] sm:w-[360px]">
      <div
        onClick={() => {
          if (wasDragged()) return
          onSelect(review)
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelect(review)
          }
        }}
        data-cursor={dict.reviews.cursorRead}
        className="flex h-full w-full cursor-pointer flex-col justify-between gap-4 p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss-600 sm:p-6"
      >
        {/* Subtle Zen quote watermark so text-only cards feel rich and balanced with zero empty voids */}
        <Quote
          aria-hidden="true"
          className="pointer-events-none absolute right-5 bottom-4 h-12 w-12 text-moss-500/[0.06]"
        />

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden="true"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-xl font-medium ${
                  review.tone === 'moss'
                    ? 'bg-moss-600/14 text-moss-800'
                    : 'bg-earth-600/14 text-earth-800'
                }`}
              >
                {review.initial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-moss-900">{review.author}</p>
                <p className="truncate text-[11px] tracking-[0.04em] text-ink-muted">{context}</p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-washi/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.1em] text-moss-700 uppercase">
              <SocialIcon
                id={review.source === 'TripAdvisor' ? 'tripadvisor' : 'google'}
                className="h-3 w-3"
              />
              <span>{review.source}</span>
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div
              className="flex items-center gap-0.5 text-earth-500"
              aria-label={formatTemplate(dict.reviews.ratingAriaTemplate, {
                rating: review.rating,
              })}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < Math.round(review.rating)
                      ? 'fill-earth-500 text-earth-500'
                      : 'fill-transparent text-earth-300'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            {review.photoCount ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-moss-500/8 px-2.5 py-0.5 text-[10px] font-medium text-moss-800">
                <Camera className="h-3 w-3 text-moss-600" aria-hidden="true" />
                <span>
                  {review.photoCount} {dict.reviews.photosOnGoogleSuffix}
                </span>
              </span>
            ) : (
              <span className="text-[10px] tracking-[0.06em] text-ink-muted">{relativeTime}</span>
            )}
          </div>

          <p className="relative z-10 line-clamp-4 text-sm leading-relaxed text-ink-soft">
            “{text}”
          </p>
        </div>

        {/* Renders real visitor-uploaded photos when present */}
        {coverPhoto ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-washi-sage/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coverPhoto.src}
              alt={coverPhoto.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {photos.length > 1 ? (
              <span className="absolute right-2.5 bottom-2.5 rounded-full bg-moss-950/75 px-2.5 py-0.5 text-[10px] font-medium text-washi backdrop-blur-sm">
                +{photos.length - 1} {dict.reviews.morePhotosSuffix}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  )
}

export function ReviewsSection({ rating, reviewCount, reviews }: ReviewsSectionProps) {
  const { dict, locale } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const rowRefs = useRef<[HTMLDivElement | null, HTMLDivElement | null, HTMLDivElement | null]>([
    null,
    null,
    null,
  ])
  const hoveredRef = useRef(false)
  const offsetsRef = useRef<[number, number, number]>([0, 0, 0])
  const dragStateRef = useRef<{
    rowIndex: 0 | 1 | 2
    pointerId: number
    startX: number
    startOffset: number
    moved: boolean
  } | null>(null)
  const lastDragTimeRef = useRef(0)

  const [selectedReview, setSelectedReview] = useState<TempleReview | null>(null)
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)

  const handleOpenReview = (review: TempleReview) => {
    setSelectedReview(review)
    setActivePhotoIndex(0)
  }

  const wasRecentlyDragged = () => performance.now() - lastDragTimeRef.current < 180

  const perRow = Math.max(4, Math.ceil(reviews.length / 3))
  const row1 = reviews.slice(0, perRow)
  const row2 = reviews.slice(perRow, perRow * 2)
  const row3 = reviews.slice(perRow * 2)

  const tracks: readonly (readonly TempleReview[])[] = [
    [...row1, ...row1, ...row1],
    [
      ...(row2.length > 0 ? row2 : row1),
      ...(row2.length > 0 ? row2 : row1),
      ...(row2.length > 0 ? row2 : row1),
    ],
    [
      ...(row3.length > 0 ? row3 : row1),
      ...(row3.length > 0 ? row3 : row1),
      ...(row3.length > 0 ? row3 : row1),
    ],
  ]

  const selectedPhotos = selectedReview?.visitorPhotos ?? []
  const activePhoto = selectedPhotos[activePhotoIndex] ?? selectedPhotos[0] ?? null

  useEffect(() => {
    if (!selectedReview) return
    const total = selectedReview.visitorPhotos?.length ?? 0
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedReview(null)
      if (e.key === 'ArrowRight' && total > 1) {
        setActivePhotoIndex((prev) => (prev + 1) % total)
      }
      if (e.key === 'ArrowLeft' && total > 1) {
        setActivePhotoIndex((prev) => (prev - 1 + total) % total)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedReview])

  // Gentle continuous auto-drift + scroll velocity boost + pointer drag on all 3 rows
  useEffect(() => {
    let rafId = 0
    let isVisible = false
    let lastTime = performance.now()
    let lastScrollY = window.scrollY
    let scrollVelocity = 0

    const onScroll = () => {
      const nextY = window.scrollY
      const delta = nextY - lastScrollY
      lastScrollY = nextY
      if (isVisible) {
        scrollVelocity = Math.max(-260, Math.min(260, scrollVelocity + delta * 1.15))
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    // Gentle base speeds in px/s (row 0 & 2 move left, row 1 moves right)
    const speeds: readonly [number, number, number] = [20, -18, 22]
    const rowIndices: readonly [0, 1, 2] = [0, 1, 2]

    const animate = (now: number) => {
      if (!isVisible) {
        rafId = 0
        return
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      for (const i of rowIndices) {
        const track = rowRefs.current[i]
        if (!track) continue
        const cycleWidth = track.scrollWidth / 3
        if (cycleWidth <= 0) continue

        let currentOffset = offsetsRef.current[i]
        if (currentOffset === 0) {
          currentOffset = cycleWidth + i * 110
        }

        const isDraggingThisRow = dragStateRef.current?.rowIndex === i
        if (!isDraggingThisRow) {
          const dir = i === 1 ? -1 : 1
          const base = hoveredRef.current ? 0 : speeds[i]
          const scrollPush = scrollVelocity * 0.45 * dir
          currentOffset += (base + scrollPush) * dt
        }

        // Seamless modular wrap across the 3 copies
        while (currentOffset >= cycleWidth * 2) {
          currentOffset -= cycleWidth
        }
        while (currentOffset < cycleWidth * 0.5) {
          currentOffset += cycleWidth
        }

        offsetsRef.current[i] = currentOffset
        track.style.transform = `translate3d(-${currentOffset.toFixed(2)}px, 0, 0)`
      }

      scrollVelocity *= Math.exp(-6 * dt)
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

    if (sectionRef.current) observer.observe(sectionRef.current)

    return () => {
      observer.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const handleRowPointerDown = (rowIndex: 0 | 1 | 2, event: PointerEvent<HTMLDivElement>) => {
    dragStateRef.current = {
      rowIndex,
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetsRef.current[rowIndex],
      moved: false,
    }
  }

  const onRowPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const dx = event.clientX - drag.startX
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (drag.moved) {
      lastDragTimeRef.current = performance.now()
      offsetsRef.current[drag.rowIndex] = drag.startOffset - dx
    }
  }

  const onRowPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    if (drag.moved) lastDragTimeRef.current = performance.now()
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    dragStateRef.current = null
  }

  const formatScore = (n: number) =>
    locale === 'pt' || locale === 'es' ? n.toFixed(1).replace('.', ',') : n.toFixed(1)

  const selectedLocalized = selectedReview ? dict.reviews.items[selectedReview.id] : undefined

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative scroll-mt-24 overflow-x-clip pt-8 pb-20 lg:pt-12 lg:pb-28"
    >
      {/* Header */}
      <div className="relative z-10 mx-auto max-w-screen-2xl px-6 sm:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <Reveal variant="fadeInTop">
              <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
                {dict.reviews.eyebrow}
              </p>
            </Reveal>

            <h2 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
              <SplitTextReveal text={dict.reviews.titlePrefix} />{' '}
              <span className="italic text-earth-500">
                <SplitTextReveal text={dict.reviews.titleItalic} delay={0.14} />
              </span>
            </h2>

            <p className="max-w-xl text-justify text-sm leading-relaxed text-ink-soft sm:text-base">
              <BlurTextReveal text={dict.reviews.caption} />
            </p>
          </div>

          {/* Single-Line Platform Rating Badges — Google & TripAdvisor scores shown on BOTH desktop and mobile */}
          <Reveal variant="fadeInBottom" className="flex flex-nowrap items-center gap-2.5 sm:gap-3">
            <TrackedLink
              href={EXTERNAL_LINKS.track.maps}
              analyticsKey="reviews.google"
              title={formatTemplate(dict.reviews.googleAriaTemplate, {
                count: reviewCount,
                rating: formatScore(rating),
              })}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-washi-sage/80 px-4 py-2.5 shadow-[0_10px_28px_rgba(42,55,31,0.06)] backdrop-blur-md transition hover:bg-washi-sage sm:gap-3 sm:px-5 sm:py-3"
            >
              <SocialIcon id="google" className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
              <span className="font-sans text-lg leading-none font-semibold tracking-tight tabular-nums text-moss-800 sm:text-xl">
                {formatScore(rating)}
              </span>
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5 text-earth-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3 w-3 fill-earth-500 text-earth-500 sm:h-3.5 sm:w-3.5"
                    />
                  ))}
                </div>
                <span className="sr-only sm:not-sr-only sm:text-[11px] sm:leading-tight sm:text-ink-muted">
                  {reviewCount} {dict.reviews.googleCountSuffix}
                </span>
              </div>
            </TrackedLink>

            <TrackedLink
              href={EXTERNAL_LINKS.socialMedia.tripadvisor}
              analyticsKey="reviews.tripadvisor"
              title={formatTemplate(dict.reviews.tripadvisorAriaTemplate, {
                rating: formatScore(DEFAULT_RATING_SUMMARY.tripadvisorRating),
              })}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-washi/90 px-4 py-2.5 text-moss-800 ring-1 ring-moss-500/15 transition hover:bg-moss-600 hover:text-washi sm:gap-2.5 sm:px-5 sm:py-3"
            >
              <SocialIcon id="tripadvisor" className="h-5 w-5 shrink-0" />
              <span className="font-sans text-lg leading-none font-semibold tabular-nums sm:text-xl">
                {formatScore(DEFAULT_RATING_SUMMARY.tripadvisorRating)}
              </span>
              <div className="sr-only sm:not-sr-only sm:flex sm:flex-col sm:text-left">
                <span className="text-[11px] leading-tight font-medium tracking-[0.08em] uppercase">
                  TripAdvisor
                </span>
                <span className="text-[10px] leading-tight text-ink-muted group-hover:text-washi/80">
                  {DEFAULT_RATING_SUMMARY.tripadvisorCount} {dict.reviews.tripadvisorCountSuffix}
                </span>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </TrackedLink>
          </Reveal>
        </div>
      </div>

      {/* 3 Draggable + Auto-Drifting + Scroll-Reactive Rows with generous vertical shadow clearance */}
      <div
        onMouseEnter={() => {
          hoveredRef.current = true
        }}
        onMouseLeave={() => {
          hoveredRef.current = false
        }}
        className="relative mt-4 space-y-5 py-10 select-none [mask-image:linear-gradient(to_right,transparent_0%,black_6%,black_94%,transparent_100%)]"
      >
        {([0, 1, 2] as const).map((rowIndex) => {
          const track = tracks[rowIndex] ?? []
          return (
            <div
              key={rowIndex}
              onPointerDown={(event) => handleRowPointerDown(rowIndex, event)}
              onPointerMove={onRowPointerMove}
              onPointerUp={onRowPointerUp}
              onPointerCancel={onRowPointerUp}
              className="cursor-grab touch-pan-y active:cursor-grabbing"
            >
              <div
                ref={(el) => {
                  rowRefs.current[rowIndex] = el
                }}
                className="flex w-max items-center gap-5 will-change-transform"
              >
                {track.map((review, index) => (
                  <ReviewCard
                    key={`r${rowIndex}-${review.id}-${index}`}
                    review={review}
                    onSelect={handleOpenReview}
                    wasDragged={wasRecentlyDragged}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Full Review + Real Visitor Multi-Photo Lightbox Modal */}
      <AnimatePresence>
        {selectedReview ? (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={`${dict.reviews.modalAriaPrefix} ${selectedReview.author}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setSelectedReview(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-moss-950/55 p-4 backdrop-blur-md sm:p-6"
          >
            <m.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[2rem] bg-washi p-6 shadow-2xl ring-1 ring-moss-500/12 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedReview(null)}
                aria-label={dict.reviews.modalCloseAria}
                className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-moss-500/10 text-moss-800 transition hover:bg-moss-500/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="space-y-5">
                <div className="flex items-center gap-3.5 pr-10">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-2xl font-medium ${
                      selectedReview.tone === 'moss'
                        ? 'bg-moss-600/14 text-moss-800'
                        : 'bg-earth-600/14 text-earth-800'
                    }`}
                  >
                    {selectedReview.initial}
                  </span>
                  <div>
                    <p className="font-medium text-moss-900">{selectedReview.author}</p>
                    <p className="text-xs text-ink-muted">
                      {selectedLocalized?.context ?? selectedReview.context} ·{' '}
                      {selectedReview.source}
                    </p>
                  </div>
                </div>

                {/* Multi-Photo Carousel (shown when real visitor photos are present) */}
                {activePhoto ? (
                  <div className="space-y-3">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-washi-warm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={activePhoto.src}
                        alt={activePhoto.alt}
                        className="h-full w-full object-cover"
                      />

                      {selectedPhotos.length > 1 ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setActivePhotoIndex(
                                (prev) => (prev - 1 + selectedPhotos.length) % selectedPhotos.length
                              )
                            }
                            aria-label={dict.reviews.modalPrevPhoto}
                            className="absolute top-1/2 left-3 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-washi/90 text-moss-900 shadow-md backdrop-blur-sm transition hover:bg-washi"
                          >
                            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setActivePhotoIndex((prev) => (prev + 1) % selectedPhotos.length)
                            }
                            aria-label={dict.reviews.modalNextPhoto}
                            className="absolute top-1/2 right-3 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-washi/90 text-moss-900 shadow-md backdrop-blur-sm transition hover:bg-washi"
                          >
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                          </button>

                          <span className="absolute right-3 bottom-3 rounded-full bg-moss-950/75 px-3 py-1 font-mono text-[11px] tabular-nums text-washi backdrop-blur-sm">
                            {activePhotoIndex + 1} / {selectedPhotos.length}
                          </span>
                        </>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <div className="flex items-center gap-1 text-earth-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-earth-500 text-earth-500" />
                  ))}
                </div>

                <p className="text-justify text-base leading-relaxed text-ink-soft">
                  “{selectedLocalized?.text ?? selectedReview.text}”
                </p>

                <div className="pt-2">
                  <TrackedLink
                    href={
                      selectedReview.source === 'TripAdvisor'
                        ? EXTERNAL_LINKS.socialMedia.tripadvisor
                        : EXTERNAL_LINKS.track.maps
                    }
                    analyticsKey="reviews.modal.external"
                    className="inline-flex items-center gap-2 rounded-full bg-moss-600/10 px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-moss-800 uppercase transition hover:bg-moss-600 hover:text-washi"
                  >
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {selectedReview.photoCount
                        ? formatTemplate(dict.reviews.modalViewPhotosTemplate, {
                            count: selectedReview.photoCount,
                            source: selectedReview.source,
                          })
                        : formatTemplate(dict.reviews.modalViewOriginalTemplate, {
                            source: selectedReview.source,
                          })}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </TrackedLink>
                </div>
              </div>
            </m.div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
