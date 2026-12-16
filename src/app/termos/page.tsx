import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { SITE } from '@/data/site'

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description:
    'Termos de Uso, propriedade intelectual e orientações informativas do site oficial do Templo Enkoji.',
  alternates: {
    canonical: '/termos',
  },
}

export default function TermosPage() {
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
              Orientações · Propriedade Intelectual
            </p>
            <h1 className="font-display text-5xl leading-[1.02] font-light text-moss-800 sm:text-6xl">
              Termos de <span className="italic text-earth-500">Uso</span>
            </h1>
            <p className="text-xs tracking-[0.12em] text-ink-muted uppercase">
              Última atualização: 2026
            </p>
          </div>

          <div className="space-y-8 text-justify text-sm leading-relaxed text-ink-soft sm:text-base sm:leading-7">
            <section className="space-y-3">
              <h2 className="font-display text-3xl font-light text-moss-800">
                1. Finalidade informativa
              </h2>
              <p>
                Este site tem caráter institucional, cultural e informativo sobre o{' '}
                <strong>{SITE.name}</strong> ({SITE.meaning}), localizado em {SITE.address.city} (
                {SITE.address.region}). Horários de visitação, cerimônias e datas de retiros podem
                sofrer alterações sem aviso prévio em razão da agenda interna do templo ou condições
                climáticas; recomendamos sempre confirmar a programação nos canais oficiais antes da
                visita.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-3xl font-light text-moss-800">
                2. Propriedade intelectual e fotografias
              </h2>
              <p>
                As fotografias autorais, identidade visual, marca do templo, ilustrações e textos
                publicados nesta página são protegidos pela legislação de direitos autorais. É
                vedada a reprodução comercial ou redistribuição sem autorização prévia.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-3xl font-light text-moss-800">
                3. Independência institucional e links de terceiros
              </h2>
              <p>
                O {SITE.name} possui administração independente em relação a outros templos e
                espaços situados no Vale dos Templos. Links para plataformas externas (como Google
                Maps, Waze, Instagram, YouTube, TripAdvisor e sistemas de inscrição de retiros) são
                oferecidos apenas por conveniência ao visitante.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-3xl font-light text-moss-800">4. Contato</h2>
              <p>
                Para solicitações relacionadas ao conteúdo deste site, entre em contato pelo e-mail{' '}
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
