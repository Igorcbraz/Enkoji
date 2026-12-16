'use client'

import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

import { SITE } from '@/data/site'
import { useI18n } from '@/i18n'

interface LegalPageContentProps {
  kind: 'privacy' | 'terms'
}

export function LegalPageContent({ kind }: LegalPageContentProps) {
  const { dict } = useI18n()
  const content = kind === 'privacy' ? dict.privacy : dict.terms

  return (
    <main id="main-content" className="px-6 pt-32 pb-20 sm:px-12 lg:pt-40">
      <article className="mx-auto max-w-3xl space-y-10">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] text-moss-700 uppercase transition hover:text-moss-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{content.backLabel}</span>
          </Link>

          <p className="text-xs font-medium tracking-[0.22em] text-moss-600 uppercase">
            {content.eyebrow}
          </p>
          <h1 className="font-display text-5xl leading-[1.02] font-light text-moss-800 sm:text-6xl">
            {content.titlePrefix}{' '}
            <span className="italic text-earth-500">{content.titleItalic}</span>
          </h1>
          <p className="text-xs tracking-[0.12em] text-ink-muted uppercase">{content.updated}</p>
        </div>

        <div className="space-y-8 text-justify text-sm leading-relaxed text-ink-soft sm:text-base sm:leading-7">
          {content.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-3xl font-light text-moss-800">{section.heading}</h2>
              <p>
                {section.body}
                {section.hasEmailLink ? (
                  <>
                    {' '}
                    <a
                      href={`mailto:${SITE.email}`}
                      className="font-medium text-moss-700 underline underline-offset-4 hover:text-moss-900"
                    >
                      {SITE.email}
                    </a>
                    .
                  </>
                ) : null}
              </p>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}
