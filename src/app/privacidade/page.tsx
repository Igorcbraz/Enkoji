import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { SITE } from '@/data/site'

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Política de Privacidade e conformidade com a LGPD (Lei 13.709/2018) do site oficial do Templo Enkoji em Itapecerica da Serra (SP).',
  alternates: {
    canonical: '/privacidade',
  },
}

export default function PrivacidadePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="px-6 pt-32 pb-20 sm:px-12 lg:pt-40">
        <article className="mx-auto max-w-3xl space-y-10">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-moss-700 uppercase transition hover:text-moss-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Voltar ao templo</span>
            </Link>

            <p className="text-xs font-medium tracking-[0.22em] text-moss-600 uppercase">
              Transparência · LGPD (Lei nº 13.709/2018)
            </p>
            <h1 className="font-display text-5xl leading-[1.02] font-light text-moss-800 sm:text-6xl">
              Política de <span className="italic text-earth-500">Privacidade</span>
            </h1>
            <p className="text-xs tracking-[0.12em] text-ink-muted uppercase">
              Última atualização: 2026
            </p>
          </div>

          <div className="space-y-8 text-justify text-sm leading-relaxed text-ink-soft sm:text-base sm:leading-7">
            <section className="space-y-3">
              <h2 className="font-display text-3xl font-light text-moss-800">
                1. Compromisso com a sua privacidade
              </h2>
              <p>
                O site institucional do <strong>{SITE.name}</strong> ({SITE.url}) respeita a sua
                privacidade e adota o princípio da coleta mínima de dados, em conformidade com a Lei
                Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018). Este site não exige
                cadastro, login nem armazena dados pessoais sensíveis de visitantes.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-3xl font-light text-moss-800">
                2. Dados técnicos e métricas de acesso
              </h2>
              <p>
                Para melhorar o desempenho, a estabilidade e a acessibilidade das páginas,
                utilizamos ferramentas de telemetria agregada e anônima (Vercel Analytics e Vercel
                Speed Insights), além de métricas básicas de navegação quando configuradas. Esses
                registros contemplam informações técnicas não identificáveis, como tipo de
                dispositivo, tempo de carregamento e páginas visitadas.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-3xl font-light text-moss-800">
                3. Conteúdos incorporados e links externos
              </h2>
              <p>
                Ao clicar para abrir o mapa interativo (Google Maps), reproduzir vídeos incorporados
                (YouTube) ou acessar canais externos oficiais (WhatsApp, Instagram, Waze,
                TripAdvisor e páginas de inscrição de retiros), o visitante passa a interagir com
                serviços de terceiros, que possuem políticas próprias de privacidade e cookies.
                Carregamos mapas e players sob demanda para reduzir transferências desnecessárias.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-3xl font-light text-moss-800">
                4. Direitos do titular e canal de contato
              </h2>
              <p>
                Caso tenha qualquer dúvida sobre esta Política de Privacidade ou deseje exercer os
                direitos previstos na LGPD, entre em contato diretamente pelo e-mail oficial{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-medium text-moss-700 underline underline-offset-4 hover:text-moss-900"
                >
                  {SITE.email}
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
