import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Footprints,
  HeartHandshake,
  MessageCircle,
  Play,
  Smile,
  Sparkles,
  Users,
  Wind,
} from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import meioAmbienteImg from '@/assets/images/caminhada/meio-ambiente.jpg'
import portalTurismoImg from '@/assets/images/caminhada/portal-turismo.jpg'
import caminhada8ed from '@/assets/images/curated/caminhada-8ed.jpg'
import caminhadaChuva from '@/assets/images/curated/caminhada-chuva.jpg'
import { CaminhadaHeroArtwork } from '@/components/experience/CaminhadaHeroArtwork'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { BlurTextReveal } from '@/components/motion/BlurTextReveal'
import { Reveal } from '@/components/motion/Reveal'
import { SplitTextReveal } from '@/components/motion/SplitTextReveal'
import { CaminhadaTrailMap } from '@/components/sections/CaminhadaTrailMap'
import { SocialIcon } from '@/components/ui/SocialIcons'
import { TrackedLink } from '@/components/ui/TrackedLink'
import { ZenActionButton } from '@/components/ui/ZenActionButton'
import { EXTERNAL_LINKS } from '@/data/links'
import { SITE } from '@/data/site'

export const metadata: Metadata = {
  title: 'Caminhada Zen — Meditação em Movimento até o Templo Enkoji',
  description:
    'Participe da Caminhada Zen mensal do Templo Enkoji em Itapecerica da Serra: gratuita, aberta a todos, todo 1º sábado do mês, saída às 8h (4,6 km da Caixa d’água ao templo) com meditação guiada na chegada.',
  alternates: {
    canonical: '/caminhadas',
  },
}

const REEL_MEMORIES = [
  {
    id: 'ed-8',
    title: '8ª Edição · Caminhada na Garoa',
    meta: '7.815 visualizações · Reel @temploenkoji',
    description: 'Grupo caminhando em presença sob a garoa serrana até o portal do Templo Enkoji.',
    href: 'https://www.instagram.com/reel/C1wv3X7sPRO/',
    image: caminhada8ed,
  },
  {
    id: 'portal-turismo',
    title: 'Inauguração do Portal Caminho do Turismo',
    meta: 'Marco histórico · Reel @temploenkoji',
    description:
      'Celebração da inauguração do portal do Caminho do Turismo unindo caminhada, meditação, yoga e tai chi.',
    href: 'https://www.instagram.com/reel/C4BUnkaL-WZ/',
    image: portalTurismoImg,
  },
  {
    id: 'meio-ambiente',
    title: 'Semana do Meio Ambiente',
    meta: 'Edição especial · Reel @temploenkoji',
    description:
      'Abertura da Semana do Meio Ambiente celebrando a preservação da Mata Atlântica em Itapecerica da Serra.',
    href: 'https://www.instagram.com/reel/C7sO7Ihv7P5/',
    image: meioAmbienteImg,
  },
  {
    id: 'ed-chuva',
    title: 'Presença em Qualquer Clima',
    meta: 'Edição na chuva · Reel @temploenkoji',
    description:
      'Estrada molhada cercada pela mata, sorrisos na chegada e a força da sangha reunida no templo.',
    href: 'https://www.instagram.com/reel/DFiP2wUOTH3/',
    image: caminhadaChuva,
  },
] as const

export default function CaminhadasPage() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="relative overflow-x-clip px-6 pt-32 pb-20 sm:px-12 lg:pt-36"
      >
        {/* Ambient Feathered Walking Backdrops — footsteps & serra ridges (zero hard edges) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_0%,black_90%,transparent_100%)]"
        >
          <svg
            viewBox="0 0 1440 520"
            fill="none"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-16 h-[480px] w-full opacity-[0.075] text-moss-700 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,black_45%,transparent_100%)]"
          >
            <path
              d="M-40 420 C220 310, 440 440, 740 280 C1020 130, 1220 220, 1480 90"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeDasharray="4 12"
            />
            {[
              { x: 110, y: 368, r: -18 },
              { x: 152, y: 356, r: -12 },
              { x: 260, y: 352, r: 10 },
              { x: 306, y: 368, r: 16 },
              { x: 460, y: 374, r: -14 },
              { x: 504, y: 356, r: -24 },
              { x: 640, y: 318, r: -30 },
              { x: 682, y: 294, r: -28 },
              { x: 890, y: 218, r: -22 },
              { x: 938, y: 204, r: -16 },
              { x: 1140, y: 166, r: -8 },
              { x: 1190, y: 158, r: -14 },
            ].map((step, idx) => (
              <g
                key={idx}
                transform={`translate(${step.x}, ${step.y}) rotate(${step.r})`}
                fill="currentColor"
              >
                <ellipse cx="0" cy="-6" rx="4.2" ry="7.2" />
                <circle cx="0" cy="4.5" r="3" />
              </g>
            ))}
          </svg>

          <svg
            viewBox="0 0 1440 400"
            fill="none"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-[44%] h-[360px] w-full opacity-[0.06] text-earth-700 [mask-image:radial-gradient(ellipse_78%_70%_at_50%_50%,black_40%,transparent_100%)]"
          >
            <path
              d="M0 320 C240 210, 480 280, 740 175 C980 80, 1200 185, 1440 120"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M0 365 C280 260, 520 325, 790 225 C1030 135, 1230 225, 1440 175"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeDasharray="5 10"
            />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-screen-2xl space-y-20 lg:space-y-28">
          {/* Hero Section: Left Narrative + Right Faithful 183-Point Real GPS Route & Elevation Map */}
          <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-moss-700 uppercase transition hover:text-moss-900"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Voltar ao Templo Enkoji</span>
              </Link>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-moss-500/12 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-moss-700 uppercase">
                  <Footprints className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Gratuita · 4,6 km</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-earth-500/12 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.14em] text-earth-700 uppercase">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Todo 1º Sábado · 8h</span>
                </span>
              </div>

              <h1 className="font-display text-5xl leading-[0.98] font-light text-moss-800 sm:text-6xl lg:text-7xl">
                <SplitTextReveal text="Caminhada Zen:" immediate />{' '}
                <span className="italic text-earth-500">
                  <SplitTextReveal text="meditação em movimento" immediate delay={0.14} />
                </span>
              </h1>

              <p className="max-w-xl text-justify text-sm leading-relaxed text-ink-soft sm:text-base sm:leading-7">
                <BlurTextReveal
                  immediate
                  delay={0.22}
                  text="Há mais de dois anos, a Caminhada Zen reúne moradores, visitantes e praticantes em uma jornada mensal gratuita de 4,6 km — saindo da Caixa d’água na Av. Quinze de Novembro até o Templo Enkoji em meio à Mata Atlântica."
                />
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <ZenActionButton
                  href={EXTERNAL_LINKS.socialMedia.whatsappGroupCaminhada}
                  analyticsKey="caminhadas.whatsapp.group"
                  label="Entrar no Grupo da Caminhada"
                  sublabel="Avisos & confirmação mensal"
                  cursorLabel="WHATSAPP"
                  variant="moss"
                />

                <TrackedLink
                  href="https://www.instagram.com/reel/C-BooWqPzby/"
                  analyticsKey="caminhadas.reel.convite"
                  className="inline-flex items-center gap-2 rounded-full bg-washi-sage/75 px-5 py-3.5 text-xs font-medium tracking-[0.14em] text-moss-800 uppercase transition hover:bg-moss-600 hover:text-washi"
                >
                  <SocialIcon id="instagram" className="h-4 w-4" />
                  <span>Ver convite no Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </TrackedLink>
              </div>
            </div>

            {/* Right: Faithful 183-Point Real GPS Route & Synchronized SRTM Elevation Profile */}
            <Reveal variant="fadeIn" immediate delay={0.16} className="lg:col-span-6">
              <CaminhadaHeroArtwork />
            </Reveal>
          </section>

          {/* Open-Air Welcoming Strip: Zero Cards/Borders — Reassuring First-Timers */}
          <Reveal>
            <section aria-label="Espírito da Caminhada Zen" className="relative py-2">
              <div
                aria-hidden="true"
                className="h-px w-full bg-gradient-to-r from-transparent via-moss-500/20 to-transparent"
              />

              <div className="grid grid-cols-1 divide-y divide-moss-500/10 py-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-moss-500/12">
                {[
                  {
                    icon: HeartHandshake,
                    eyebrow: 'Primeira vez?',
                    title: 'Todos são bem-vindos',
                    text: 'Não precisa ser budista nem ter experiência em trilhas ou meditação — basta vir de coração aberto.',
                  },
                  {
                    icon: Wind,
                    eyebrow: 'Ritmo sereno',
                    title: 'Não é corrida',
                    text: 'Caminhamos bem devagar e em grupo, respeitando o fôlego, as pausas e o tempo de cada pessoa.',
                  },
                  {
                    icon: Users,
                    eyebrow: 'Nada esportivo',
                    title: 'Para todas as idades',
                    text: 'Iniciantes, famílias e amigos seguem juntos em clima leve — sem pressa, sem competição.',
                  },
                  {
                    icon: Smile,
                    eyebrow: 'Sem burocracia',
                    title: 'Gratuita e aberta',
                    text: 'Sem inscrição prévia nem taxas: coloque tênis confortável, traga água e junte-se a nós na saída.',
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 py-5 first:pt-0 last:pb-0 sm:px-5 sm:py-4 lg:px-7 lg:py-1 lg:first:pl-0 lg:last:pr-0"
                    >
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-moss-500/10 text-moss-700">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <div className="space-y-1">
                        <p className="text-[10px] font-medium tracking-[0.2em] text-earth-600 uppercase">
                          {item.eyebrow}
                        </p>
                        <h2 className="font-display text-xl leading-snug font-normal text-moss-900">
                          {item.title}
                        </h2>
                        <p className="text-xs leading-relaxed text-ink-soft sm:text-[13px]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div
                aria-hidden="true"
                className="h-px w-full bg-gradient-to-r from-transparent via-moss-500/20 to-transparent"
              />
            </section>
          </Reveal>

          {/* Interactive Scroll-Drawn Trail Journey with Real Streets, Altitudes & Clean Documentary Photos */}
          <CaminhadaTrailMap />

          {/* Real Reels & Memories Gallery */}
          <section className="space-y-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-3">
                <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.22em] text-moss-600 uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mais de 2 Anos de Edições · 2023 – Hoje</span>
                </p>
                <h2 className="font-display text-4xl leading-tight font-light text-moss-800 sm:text-5xl">
                  Registros de quem <span className="italic text-earth-500">caminhou conosco</span>
                </h2>
              </div>

              <TrackedLink
                href="https://www.instagram.com/reel/DKmgimwMMVl/"
                analyticsKey="caminhadas.reel.2anos"
                className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-moss-700 uppercase transition hover:text-moss-900"
              >
                <span>Ver Reel de 2 Anos da Caminhada</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </TrackedLink>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {REEL_MEMORIES.map((reel, idx) => (
                <Reveal key={reel.id} variant="fadeInBottom" delay={0.06 * idx}>
                  <TrackedLink
                    href={reel.href}
                    analyticsKey={`caminhadas.memory.${reel.id}`}
                    data-cursor="REEL"
                    className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-washi-sage/60 shadow-[0_14px_38px_rgba(42,55,31,0.08)] transition duration-500 hover:-translate-y-1 hover:bg-washi-sage"
                  >
                    <div className="relative aspect-[9/12] w-full overflow-hidden bg-moss-950">
                      <Image
                        src={reel.image}
                        alt={reel.title}
                        placeholder="blur"
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-moss-950/20">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-washi/90 text-moss-800 shadow-lg transition group-hover:scale-110">
                          <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-2 p-5">
                      <div className="space-y-1.5">
                        <p className="text-[10px] font-medium tracking-[0.14em] text-earth-700 uppercase">
                          {reel.meta}
                        </p>
                        <h3 className="font-display text-2xl leading-tight font-light text-moss-800">
                          {reel.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-ink-soft">{reel.description}</p>
                      </div>
                    </div>
                  </TrackedLink>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Closing WhatsApp Confirmation Banner */}
          <Reveal
            variant="fadeInBottom"
            className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-moss-800 p-8 text-washi shadow-[0_24px_64px_rgba(42,55,31,0.18)] sm:flex-row sm:items-center sm:p-10"
          >
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-medium tracking-[0.2em] text-washi/75 uppercase">
                Confirmação da Próxima Edição
              </p>
              <h2 className="font-display text-3xl leading-tight font-light text-washi sm:text-4xl">
                Venha dar o próximo passo com a sangha do {SITE.name}.
              </h2>
              <p className="text-sm text-washi/80">
                Acompanhe avisos de clima, ponto de encontro e confirmação da próxima edição mensal
                direto no grupo oficial.
              </p>
            </div>

            <TrackedLink
              href={EXTERNAL_LINKS.socialMedia.whatsappGroupCaminhada}
              analyticsKey="caminhadas.bottom.whatsapp"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-washi px-6 py-4 text-xs font-medium tracking-[0.14em] text-moss-900 uppercase transition hover:bg-washi-warm sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-moss-700" aria-hidden="true" />
              <span>Grupo Caminhada Zen</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TrackedLink>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  )
}
