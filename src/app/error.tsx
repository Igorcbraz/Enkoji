'use client'

import { useEffect } from 'react'

import { useI18n } from '@/i18n'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function GlobalError({ error, reset }: ErrorPageProps) {
  const { dict } = useI18n()

  useEffect(() => {
    console.error('Unhandled application error:', error)
  }, [error])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center text-ink">
      <p className="text-xs tracking-[0.26em] text-earth-500 uppercase">{dict.errorPage.eyebrow}</p>
      <h1 className="mt-4 font-display text-4xl font-light text-moss-800 sm:text-6xl">
        {dict.errorPage.titlePrefix}{' '}
        <span className="italic text-earth-500">{dict.errorPage.titleItalic}</span>.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
        {dict.errorPage.body}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-9 inline-flex cursor-pointer items-center gap-3 rounded-full bg-moss-600 px-8 py-3.5 text-xs font-medium tracking-[0.18em] text-washi uppercase transition hover:bg-moss-700"
      >
        {dict.errorPage.cta}
      </button>
    </main>
  )
}
