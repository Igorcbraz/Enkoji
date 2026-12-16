'use client'

import {
  ArrowUpRight,
  Clock,
  Compass,
  Footprints,
  Heart,
  MapPin,
  Mountain,
  Sun,
  Trees,
} from 'lucide-react'
import Image, { type StaticImageData } from 'next/image'
import { useEffect, useRef, useState } from 'react'

import caixaDaguaImg from '@/assets/images/caminhada/caixa-dagua.jpg'
import encontroCentroImg from '@/assets/images/caminhada/encontro-centro.jpg'
import estradaTerraImg from '@/assets/images/caminhada/estrada-terra.jpg'
import gramadoTemploImg from '@/assets/images/caminhada/gramado-templo.jpg'
import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { CAMINHADA_GOOGLE_MAPS_ROUTE_URL, CAMINHADA_ROUTE_META } from '@/data/caminhadaRoute'

interface TrailCheckpoint {
  id: string
  step: string
  time: string
  km: string
  elevation: string
  title: string
  streets: string
  description: string
  tipLabel: string
  tipText: string
  photo: StaticImageData
  photoAlt: string
  icon: 'pin' | 'steps' | 'trees' | 'temple'
}

const TRAIL_CHECKPOINTS: readonly TrailCheckpoint[] = [
  {
    id: 'concentracao',
    step: '01',
    time: '07h30',
    km: 'Km 0,0',
    elevation: '919 m',
    title: 'Concentração na Caixa d’água',
    streets: 'Av. Quinze de Novembro, 22 · Centro',
    description:
      'Ponto histórico de encontro onde a comunidade se reúne para boas-vindas, alongamento leve e sintonia coletiva antes de iniciar a descida em direção ao templo.',
    tipLabel: 'Dica de ponto de encontro',
    tipText:
      'Chegue por volta das 7h30 para saída pontual às 8h. Em edições temáticas (como o Setembro Amarelo), o ponto pode sair do Itapecerica Shopping — sempre avisado no grupo de WhatsApp.',
    photo: caixaDaguaImg,
    photoAlt: 'Caixa d’água no centro de Itapecerica da Serra — ponto oficial de concentração',
    icon: 'pin',
  },
  {
    id: 'centro',
    step: '02',
    time: '08h00',
    km: 'Km 0,2 – 1,8',
    elevation: '904 → 825 m',
    title: 'Praça da Bandeira & R. Manoel Máximino',
    streets: 'Praça João Pessoa → Praça da Bandeira → R. Manoel Máximino da Rosa',
    description:
      'Os primeiros 1,8 km seguem em descida suave pelas ruas centrais até a rotatória (ponto mais baixo do trajeto, 825 m), transformando o caminhar urbano em atenção plena.',
    tipLabel: 'Como se preparar',
    tipText:
      'Use tênis confortável, roupa leve, protetor solar e traga garrafa de água. O ritmo é acolhedor e acessível para iniciantes e todas as idades.',
    photo: encontroCentroImg,
    photoAlt: 'Grupo reunido no centro de Itapecerica da Serra iniciando a Caminhada Zen',
    icon: 'steps',
  },
  {
    id: 'estrada-mata',
    step: '03',
    time: '08h25',
    km: 'Km 2,0 – 3,8',
    elevation: '825 → 896 m',
    title: 'Estr. Joaquim Cardoso Filho & Mata',
    streets: 'Rotatória → Estr. Joaquim Cardoso Filho (~2,0 km) · Caminho do Turismo',
    description:
      'Quase metade do percurso serpenteia em meio à Mata Atlântica, subindo gradualmente até os 896 m enquanto o som da cidade dá lugar aos pássaros e ao ar serrano.',
    tipLabel: 'Sobre o relevo',
    tipText:
      'O trajeto total tem 112 m de subida e 190 m de descida — com ondulações moderadas na estrada arborizada. Caminhe em presença, respeitando seu fôlego.',
    photo: estradaTerraImg,
    photoAlt: 'Participantes caminhando pela estrada arborizada cercada pela Mata Atlântica',
    icon: 'trees',
  },
  {
    id: 'chegada',
    step: '04',
    time: '08h55 – 10h00',
    km: 'Km 4,0 – 4,6',
    elevation: '876 → 828 m',
    title: 'R. Siri → R. Izequias Hengles · Enkoji',
    streets: 'R. Siri → R. Izequias Hengles, 485 · Chácara das Palmeiras',
    description:
      'Descida final até o portal do Templo Enkoji com acolhimento do monge nos jardins e meditação guiada no Hondō (9h15 às 10h). Edições especiais integram yoga, tai chi ou musicoterapia.',
    tipLabel: 'Gratuita & sem inscrição',
    tipText:
      'A Caminhada Zen é totalmente gratuita e aberta a todos — não exige cadastro prévio, basta comparecer e confirmar avisos mensais no grupo oficial.',
    photo: gramadoTemploImg,
    photoAlt: 'Participantes da Caminhada Zen reunidos no gramado em frente ao Templo Enkoji',
    icon: 'temple',
  },
] as const

function CheckpointIcon({ icon }: { icon: TrailCheckpoint['icon'] }) {
  switch (icon) {
    case 'pin':
      return <MapPin className="h-4 w-4" aria-hidden="true" />
    case 'steps':
      return <Footprints className="h-4 w-4" aria-hidden="true" />
    case 'trees':
      return <Trees className="h-4 w-4" aria-hidden="true" />
    default:
      return <Heart className="h-4 w-4" aria-hidden="true" />
  }
}

/**
 * Scroll-drawn illustrated trail journey using real Google Maps street milestones,
 * real SRTM altitudes, and clean documentary photos from each stage — zero boxy cards.
 */
export function CaminhadaTrailMap() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const routePathRef = useRef<SVGPathElement | null>(null)
  const walkerHaloRef = useRef<SVGCircleElement | null>(null)
  const walkerDotRef = useRef<SVGCircleElement | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0.08)

  useEffect(() => {
    let rafId = 0
    let smooth = 0.08
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const el = sectionRef.current
      if (el) {
        const rect = el.getBoundingClientRect()
        const vh = window.innerHeight || 900
        const start = vh * 0.78
        const end = -rect.height + vh * 0.55
        const raw = (start - rect.top) / Math.max(start - end, 1)
        const target = Math.max(0.04, Math.min(1, raw))

        const damping = 1 - Math.exp(-7 * dt)
        smooth += (target - smooth) * damping
        setScrollProgress(smooth)

        const pathEl = routePathRef.current
        if (pathEl && walkerDotRef.current && walkerHaloRef.current) {
          const totalLen = pathEl.getTotalLength()
          const pt = pathEl.getPointAtLength(totalLen * smooth)
          walkerDotRef.current.setAttribute('cx', pt.x.toFixed(1))
          walkerDotRef.current.setAttribute('cy', pt.y.toFixed(1))
          walkerHaloRef.current.setAttribute('cx', pt.x.toFixed(1))
          walkerHaloRef.current.setAttribute('cy', pt.y.toFixed(1))
        }
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  const activeStepIndex = Math.min(
    TRAIL_CHECKPOINTS.length - 1,
    Math.floor(scrollProgress * TRAIL_CHECKPOINTS.length)
  )

  return (
    <section ref={sectionRef} className="relative py-10 lg:py-16">
      {/* Section Header */}
      <div className="mb-16 flex flex-col justify-between gap-6 lg:mb-24 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-4">
          <Reveal variant="fadeInTop">
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.24em] text-moss-600 uppercase">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Percurso Oficial · {CAMINHADA_ROUTE_META.distanceDisplay} ·{' '}
                {CAMINHADA_ROUTE_META.durationDisplay}
              </span>
            </p>
          </Reveal>

          <h2 className="font-display text-4xl leading-[1.02] font-light text-moss-800 sm:text-5xl lg:text-6xl">
            <SplitTextReveal text="Da Caixa d’água ao" />{' '}
            <span className="italic text-earth-500">
              <SplitTextReveal text="silêncio do Hondō" delay={0.14} />
            </span>
          </h2>

          <p className="max-w-xl text-justify text-sm leading-relaxed text-ink-soft sm:text-base">
            <BlurTextReveal text="Role pelo trajeto real para acompanhar cada rua, altitude e dica prática — da saída na Av. Quinze de Novembro até a chegada na Rua Izequias Hengles, 485." />
          </p>
        </div>

        {/* Live Scroll Distance + Official Maps Route Link */}
        <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
          <div className="inline-flex items-center gap-3.5 rounded-full bg-washi-sage/65 px-5 py-2.5 text-xs backdrop-blur-sm">
            <span className="inline-flex items-center gap-1.5 font-sans font-semibold tabular-nums text-moss-800">
              <Footprints className="h-3.5 w-3.5 text-moss-600" aria-hidden="true" />
              <span>
                {(scrollProgress * CAMINHADA_ROUTE_META.distanceKm).toFixed(1).replace('.', ',')} km
              </span>
            </span>
            <span aria-hidden="true" className="h-3.5 w-px bg-moss-500/20" />
            <span className="text-ink-muted">
              Etapa {activeStepIndex + 1} de {TRAIL_CHECKPOINTS.length}
            </span>
          </div>

          <TrackedLink
            href={CAMINHADA_GOOGLE_MAPS_ROUTE_URL}
            analyticsKey="caminhadas.trail.google_maps"
            className="inline-flex items-center gap-1.5 rounded-full bg-moss-600/10 px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-moss-800 uppercase transition hover:bg-moss-600 hover:text-washi"
          >
            <span>Abrir rota</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </TrackedLink>
        </div>
      </div>

      {/* Organic Scroll-Drawn Trail Spine + 4 Real Street Checkpoints with Clean Photos */}
      <div className="relative">
        {/* Desktop Center Winding Scroll-Drawn Trail SVG */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-48 -translate-x-1/2 lg:block"
        >
          <svg
            viewBox="0 0 180 1280"
            preserveAspectRatio="none"
            fill="none"
            className="h-full w-full overflow-visible"
          >
            <path
              d="M90 28 C142 190, 40 340, 92 480 C142 620, 38 770, 90 920 C138 1060, 62 1175, 90 1252"
              stroke="#806C64"
              strokeOpacity="0.24"
              strokeWidth="2.2"
              strokeDasharray="5 9"
              strokeLinecap="round"
            />
            <path
              ref={routePathRef}
              d="M90 28 C142 190, 40 340, 92 480 C142 620, 38 770, 90 920 C138 1060, 62 1175, 90 1252"
              stroke="#50643C"
              strokeWidth="3.2"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={100 - scrollProgress * 100}
            />
            <circle ref={walkerHaloRef} cx="90" cy="28" r="15" fill="#50643C" fillOpacity="0.16" />
            <circle
              ref={walkerDotRef}
              cx="90"
              cy="28"
              r="6"
              fill="#425431"
              stroke="#F5F2EA"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        {/* Mobile Left Vertical Scroll-Drawn Trail Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 bottom-3 left-4 w-px bg-earth-500/20 lg:hidden"
        >
          <div
            className="w-full origin-top bg-moss-600 transition-transform duration-150"
            style={{
              height: '100%',
              transform: `scaleY(${scrollProgress.toFixed(3)})`,
            }}
          />
        </div>

        {/* 4 Checkpoints */}
        <ol className="relative space-y-16 lg:space-y-24">
          {TRAIL_CHECKPOINTS.map((cp, idx) => {
            const isLeft = idx % 2 === 0
            const reached = scrollProgress >= idx * 0.24

            return (
              <li
                key={cp.id}
                className="relative grid grid-cols-1 items-start gap-6 pl-12 lg:grid-cols-12 lg:gap-12 lg:pl-0"
              >
                {/* Mobile Pin */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 left-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 transition duration-500 lg:hidden ${
                    reached
                      ? 'border-washi bg-moss-600 shadow-[0_0_0_4px_rgba(80,100,60,0.18)]'
                      : 'border-earth-400 bg-washi'
                  }`}
                />

                {/* Desktop Center Checkpoint Node */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 left-1/2 z-10 hidden -translate-x-1/2 lg:flex"
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition duration-500 ${
                      reached
                        ? 'border-washi bg-moss-600 text-washi shadow-[0_0_0_8px_rgba(80,100,60,0.14)]'
                        : 'border-moss-500/30 bg-washi text-moss-700'
                    }`}
                  >
                    <CheckpointIcon icon={cp.icon} />
                  </span>
                </div>

                {/* Main Open-Air Checkpoint Narrative */}
                <div
                  className={`space-y-3.5 ${
                    isLeft
                      ? 'lg:col-span-5 lg:pr-6 lg:text-right'
                      : 'lg:col-span-5 lg:col-start-8 lg:pl-6 lg:text-left'
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-2 ${
                      isLeft ? 'lg:justify-end' : 'lg:justify-start'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-moss-500/12 px-3 py-1 font-sans text-xs font-semibold tabular-nums text-moss-800">
                      <Clock className="h-3 w-3 text-moss-600" aria-hidden="true" />
                      <span>{cp.time}</span>
                    </span>
                    <span className="font-sans text-[11px] font-medium tracking-[0.14em] text-earth-600 uppercase">
                      {cp.km}
                    </span>
                    <span className="inline-flex items-center gap-1 font-sans text-[11px] tabular-nums text-ink-muted">
                      <Mountain className="h-3 w-3 text-moss-600" aria-hidden="true" />
                      <span>{cp.elevation}</span>
                    </span>
                  </div>

                  <h3 className="font-display text-3xl leading-tight font-light text-moss-800 sm:text-4xl">
                    {cp.title}
                  </h3>

                  <p className="text-xs font-medium tracking-[0.1em] text-moss-600/90 uppercase">
                    {cp.streets}
                  </p>

                  <p className="text-justify text-sm leading-relaxed text-ink-soft sm:text-[15px] sm:leading-7">
                    {cp.description}
                  </p>
                </div>

                {/* Opposite Margin: Real Clean Stage Photo + Integrated Field-Note Tip */}
                <div
                  className={`space-y-4 ${
                    isLeft
                      ? 'lg:col-span-5 lg:col-start-8 lg:pt-2 lg:pl-6'
                      : 'lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pt-2 lg:pr-6 lg:text-right'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full max-w-md overflow-hidden rounded-2xl shadow-[0_14px_38px_rgba(42,55,31,0.12)] lg:inline-block">
                    <Image
                      src={cp.photo}
                      alt={cp.photoAlt}
                      placeholder="blur"
                      sizes="(max-width: 1024px) 84vw, 420px"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>

                  <div
                    className={`border-l-2 border-moss-500/25 pl-4 ${
                      isLeft ? '' : 'lg:border-r-2 lg:border-l-0 lg:pr-4 lg:pl-0'
                    }`}
                  >
                    <p
                      className={`inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.18em] text-earth-600 uppercase ${
                        isLeft ? '' : 'lg:flex-row-reverse'
                      }`}
                    >
                      <Sun className="h-3 w-3 text-earth-500" aria-hidden="true" />
                      <span>{cp.tipLabel}</span>
                    </p>
                    <p className="mt-1.5 text-justify text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {cp.tipText}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
