'use client'

import { ArrowUpRight, Star } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { EXTERNAL_LINKS } from '@/data/links'
import type { TempleReview } from '@/data/reviews'

interface ReviewsSectionProps {
  rating: number
  reviewCount: number
  reviews: readonly TempleReview[]
}

function ReviewCard({ review }: { review: TempleReview }) {
  return (
    <article className="flex w-[300px] shrink-0 flex-col justify-between gap-4 rounded-[1.85rem] bg-washi-warm/85 p-6 shadow-[0_12px_36px_rgba(42,55,31,0.055)] ring-1 ring-moss-500/8 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-washi-warm sm:w-[360px]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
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
            <p className="text-[11px] tracking-[0.08em] text-ink-muted">{review.relativeTime}</p>
          </div>
        </div>

        <span className="shrink-0 rounded-full bg-washi/80 px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-moss-700 uppercase">
          {review.source}
        </span>
      </div>

      <div
        className="flex items-center gap-0.5 text-earth-500"
        aria-label={`Avaliação ${review.rating} de 5 estrelas`}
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

      <p className="text-sm leading-relaxed text-ink-soft">“{review.text}”</p>
    </article>
  )
}

export function ReviewsSection({ rating, reviewCount, reviews }: ReviewsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)
  const row3Ref = useRef<HTMLDivElement>(null)

  // Split reviews across 3 horizontal tracks (duplicated cleanly for wide viewports)
  const perRow = Math.max(4, Math.ceil(reviews.length / 3))
  const row1 = reviews.slice(0, perRow)
  const row2 = reviews.slice(perRow, perRow * 2)
  const row3 = reviews.slice(perRow * 2)

  const track1 = [...row1, ...row1]
  const track2 = [...(row2.length > 0 ? row2 : row1), ...(row2.length > 0 ? row2 : row1)]
  const track3 = [...(row3.length > 0 ? row3 : row1), ...(row3.length > 0 ? row3 : row1)]

  useEffect(() => {
    let rafId = 0
    let currentProgress = 0.5
    let lastTime = performance.now()

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const el = sectionRef.current
      if (el) {
        const rect = el.getBoundingClientRect()
        const viewportH = window.innerHeight || 900
        const totalTravel = viewportH + rect.height
        const raw = totalTravel > 0 ? (viewportH - rect.top) / totalTravel : 0.5
        const target = Math.max(0, Math.min(1, raw))

        const lerpFactor = 1 - Math.exp(-7 * dt)
        currentProgress += (target - currentProgress) * lerpFactor

        const shift1 = -6 - currentProgress * 16 // -6% -> -22%
        const shift2 = -22 + currentProgress * 16 // -22% -> -6%
        const shift3 = -10 - currentProgress * 14 // -10% -> -24%

        if (row1Ref.current) {
          row1Ref.current.style.transform = `translate3d(${shift1.toFixed(3)}%, 0, 0)`
        }
        if (row2Ref.current) {
          row2Ref.current.style.transform = `translate3d(${shift2.toFixed(3)}%, 0, 0)`
        }
        if (row3Ref.current) {
          row3Ref.current.style.transform = `translate3d(${shift3.toFixed(3)}%, 0, 0)`
        }
      }

      rafId = window.requestAnimationFrame(animate)
    }

    rafId = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="reviews"
      className="relative scroll-mt-24 overflow-x-clip py-24 lg:py-36"
    >
      {/* Header */}
      <div className="relative z-10 mx-auto max-w-screen-2xl px-6 sm:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-4">
            <Reveal variant="fadeInTop">
              <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
                Vozes da Sangha · Avaliações Reais
              </p>
            </Reveal>

            <h2 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
              <SplitTextReveal text="Quem cruza o portal," />{' '}
              <span className="italic text-earth-500">
                <SplitTextReveal text="leva o silêncio" delay={0.14} />
              </span>
            </h2>

            <p className="max-w-xl text-justify text-sm leading-relaxed text-ink-soft sm:text-base">
              <BlurTextReveal text="Relatos de visitantes e praticantes que viveram um momento de paz, natureza e meditação no Templo Enkoji." />
            </p>
          </div>

          {/* Rating Summary Pill + Google & TripAdvisor links */}
          <Reveal variant="fadeInBottom" className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-full bg-washi-sage/75 px-5 py-3 shadow-[0_10px_28px_rgba(42,55,31,0.06)] backdrop-blur-md">
              <span className="font-display text-3xl font-normal text-moss-800">
                {rating.toFixed(1).replace('.', ',')}
              </span>
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5 text-earth-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-earth-500 text-earth-500" />
                  ))}
                </div>
                <span className="text-[11px] tracking-[0.06em] text-ink-muted">
                  +{reviewCount} avaliações no Google
                </span>
              </div>
            </div>

            <TrackedLink
              href={EXTERNAL_LINKS.socialMedia.tripadvisor}
              analyticsKey="reviews.tripadvisor"
              className="inline-flex items-center gap-2 rounded-full bg-washi/85 px-4 py-3 text-xs font-medium tracking-[0.12em] text-moss-800 uppercase ring-1 ring-moss-500/15 transition hover:bg-moss-600 hover:text-washi"
            >
              <span>TripAdvisor</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </TrackedLink>
          </Reveal>
        </div>
      </div>

      {/* 3 Scroll-Driven Alternating Horizontal Rows (GitFest-inspired, Zen Washi aesthetic) */}
      <div className="relative mt-14 space-y-5 [mask-image:linear-gradient(to_right,transparent_0%,black_7%,black_93%,transparent_100%)]">
        <div
          ref={row1Ref}
          className="flex w-max gap-5 will-change-transform"
          style={{ transform: 'translate3d(-12%, 0, 0)' }}
        >
          {track1.map((review, index) => (
            <ReviewCard key={`r1-${review.id}-${index}`} review={review} />
          ))}
        </div>

        <div
          ref={row2Ref}
          className="flex w-max gap-5 will-change-transform"
          style={{ transform: 'translate3d(-16%, 0, 0)' }}
        >
          {track2.map((review, index) => (
            <ReviewCard key={`r2-${review.id}-${index}`} review={review} />
          ))}
        </div>

        <div
          ref={row3Ref}
          className="hidden w-max gap-5 will-change-transform md:flex"
          style={{ transform: 'translate3d(-14%, 0, 0)' }}
        >
          {track3.map((review, index) => (
            <ReviewCard key={`r3-${review.id}-${index}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  )
}
