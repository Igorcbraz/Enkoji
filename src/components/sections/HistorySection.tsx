'use client'

import { m, useScroll, useTransform } from 'motion/react'
import Image from 'next/image'
import { useRef } from 'react'

import altarCeremony from '@/assets/images/background.png'
import templeFront from '@/assets/images/grid-footer-3.jpg'
import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { ParallaxFrame } from '@/components/motion/ParallaxFrame'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const TIMELINE_BEATS = [
  {
    year: '1918',
    title: 'Origens no Japão',
    text: 'Nasce no Japão o Rev. Tensho Ohata — o mestre que atravessaria oceanos para plantar a tradição Zen na serra paulista.',
  },
  {
    year: '1991',
    title: 'O Chamado da Serra',
    text: 'Iniciam-se as obras do Templo Enkoji junto ao Vale dos Templos, para acolher a comunidade nascida das atividades junto ao Kinkaku-ji.',
  },
  {
    year: '2001',
    title: 'Inauguração do Enkoji',
    text: 'Após dez anos de construção silenciosa, o templo é inaugurado em cerimônia com autoridades locais e visitantes do Brasil e do Japão.',
  },
  {
    year: 'Hoje',
    title: 'Santuário Vivo',
    text: 'Mais de duas décadas de meditação Zazen, retiros contemplativos e convivência harmônica com a Mata Atlântica.',
  },
] as const

export function HistorySection() {
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])
  const cloudDriftX = useTransform(scrollYProgress, [0, 1], [-30, 40])

  return (
    <section
      id="history"
      className="relative scroll-mt-24 overflow-hidden px-6 py-24 sm:px-12 lg:py-36"
    >
      {/* Seamless Edge-Feathered Sumi-e Mountain & Bamboo Background Illustrations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]"
      >
        <div className="absolute top-12 -left-[6%] h-[420px] w-[112%] [mask-image:linear-gradient(to_bottom,black_0%,black_52%,transparent_100%)]">
          <m.svg
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            fill="none"
            style={prefersReducedMotion ? undefined : { x: cloudDriftX }}
            className="h-full w-full max-w-none opacity-[0.07] text-moss-600 [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_88%,transparent_100%)]"
          >
            <path
              d="M0 310C210 215 370 150 580 215C780 275 960 120 1180 175C1305 205 1380 180 1440 160V420H0V310Z"
              fill="currentColor"
            />
            <path
              d="M40 265C260 190 500 260 740 190C960 120 1180 210 1400 140"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="6 10"
            />
          </m.svg>
        </div>

        {/* Left feathered bamboo ink stems */}
        <svg
          viewBox="0 0 260 680"
          fill="none"
          className="absolute bottom-16 -left-6 hidden h-[520px] w-auto opacity-[0.07] text-earth-600 [mask-image:linear-gradient(to_bottom,transparent_0%,black_18%,black_82%,transparent_100%)] lg:block"
        >
          <path d="M58 670C64 510 72 340 94 40" stroke="currentColor" strokeWidth="3" />
          <path d="M112 670C106 520 116 370 132 130" stroke="currentColor" strokeWidth="2" />
          <path d="M78 240C122 222 158 214 196 196" stroke="currentColor" strokeWidth="1.4" />
          <path d="M70 385C32 365 18 352 4 335" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="198"
            cy="194"
            rx="22"
            ry="6"
            transform="rotate(-18 198 194)"
            fill="currentColor"
          />
          <ellipse
            cx="156"
            cy="212"
            rx="18"
            ry="5"
            transform="rotate(-10 156 212)"
            fill="currentColor"
          />
          <ellipse
            cx="22"
            cy="346"
            rx="18"
            ry="5"
            transform="rotate(25 22 346)"
            fill="currentColor"
          />
        </svg>

        {/* Giant feathered Enso water-ring watermark */}
        <svg
          viewBox="0 0 400 400"
          fill="none"
          className="absolute right-[-6%] bottom-[12%] h-[460px] w-[460px] opacity-[0.05] text-moss-700 [mask-image:radial-gradient(closest-side,black_55%,transparent_100%)]"
        >
          <path
            d="M292 108A138 138 0 1 0 328 242"
            stroke="currentColor"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-screen-2xl space-y-20">
        {/* Flowing Editorial Header */}
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <Reveal variant="fadeInTop">
            <p className="text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
              Nossa História
            </p>
          </Reveal>

          <h2 className="font-display text-4xl leading-[1.02] font-light text-moss-800 sm:text-6xl lg:text-7xl">
            <SplitTextReveal text="Uma década esculpida em" className="justify-center" />{' '}
            <span className="italic text-earth-500">
              <SplitTextReveal text="silêncio e madeira" delay={0.14} className="justify-center" />
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-justify text-sm leading-relaxed text-ink-soft sm:text-center sm:text-base sm:leading-7">
            <BlurTextReveal text="Enkoji significa Templo do Círculo Luminoso — uma casa da tradição budista japonesa Zen construída ao longo de dez anos em harmonia com a serra." />
          </p>
        </div>

        {/* Visual Scroll-Drawn Chronological Timeline */}
        <div ref={timelineRef} className="relative mx-auto max-w-5xl py-6">
          {/* Base subtle track */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-px bg-moss-500/18 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Live scroll-drawn moss ink line */}
          <m.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { scaleY: lineScaleY }}
            className="absolute top-0 bottom-0 left-5 w-[2px] origin-top bg-linear-to-b from-moss-500 via-earth-400 to-moss-600 md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-14 md:space-y-20">
            {TIMELINE_BEATS.map((beat, index) => {
              const isLeft = index % 2 === 0

              return (
                <li
                  key={beat.year}
                  className="relative grid grid-cols-1 items-center gap-6 pl-14 md:grid-cols-2 md:gap-14 md:pl-0"
                >
                  {/* Luminous moss node dot */}
                  <span
                    aria-hidden="true"
                    className="absolute top-2 left-[14px] flex h-3.5 w-3.5 items-center justify-center rounded-full bg-washi ring-2 ring-moss-500 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-moss-600" />
                  </span>

                  <Reveal
                    variant={isLeft ? 'fadeInRight' : 'fadeInLeft'}
                    className={
                      isLeft
                        ? 'md:col-start-1 md:pr-6 md:text-right'
                        : 'md:col-start-2 md:pl-6 md:text-left'
                    }
                  >
                    <span className="font-display text-5xl font-light text-moss-600/85 sm:text-6xl">
                      {beat.year}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-normal text-moss-900 sm:text-3xl">
                      {beat.title}
                    </h3>
                    <p
                      className={`mt-3 text-justify text-sm leading-relaxed text-ink-soft sm:text-[15px] sm:leading-7 ${
                        isLeft ? 'md:ml-auto md:max-w-md' : 'md:mr-auto md:max-w-md'
                      }`}
                    >
                      {beat.text}
                    </p>
                  </Reveal>

                  {/* Visual architectural accent paired with 1991 and 2001 milestones */}
                  {beat.year === '1991' ? (
                    <Reveal
                      variant="fadeIn"
                      delay={0.12}
                      className="md:col-start-1 md:row-start-1 md:pr-6"
                    >
                      <ParallaxFrame
                        className="aspect-[16/10] w-full rounded-[1.75rem] shadow-[0_22px_50px_rgba(42,55,31,0.12)]"
                        intensity={16}
                      >
                        <Image
                          src={altarCeremony}
                          alt="Cerimônia no altar principal do Templo Enkoji"
                          placeholder="blur"
                          sizes="(max-width: 1024px) 90vw, 36vw"
                          className="h-full w-full object-cover"
                        />
                      </ParallaxFrame>
                    </Reveal>
                  ) : null}

                  {beat.year === '2001' ? (
                    <Reveal
                      variant="fadeIn"
                      delay={0.12}
                      className="md:col-start-2 md:row-start-1 md:pl-6"
                    >
                      <ParallaxFrame
                        className="aspect-[16/10] w-full rounded-[1.75rem] shadow-[0_22px_50px_rgba(42,55,31,0.14)]"
                        intensity={18}
                      >
                        <Image
                          src={templeFront}
                          alt="Fachada principal do Templo Enkoji inaugurado em 2001 em meio à Mata Atlântica"
                          placeholder="blur"
                          sizes="(max-width: 1024px) 90vw, 40vw"
                          className="h-full w-full object-cover"
                        />
                      </ParallaxFrame>
                    </Reveal>
                  ) : null}
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
