'use client'

import Link from 'next/link'

import { useI18n } from '@/i18n'

export default function NotFound() {
  const { dict } = useI18n()

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center text-ink">
      <p className="text-xs tracking-[0.26em] text-moss-500 uppercase">{dict.notFound.eyebrow}</p>
      <h1 className="mt-4 font-display text-5xl font-light text-moss-800 sm:text-7xl">
        {dict.notFound.titlePrefix}{' '}
        <span className="italic text-earth-500">{dict.notFound.titleItalic}</span>.
      </h1>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
        {dict.notFound.body}
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-3 rounded-full bg-moss-600 px-8 py-3.5 text-xs font-medium tracking-[0.18em] text-washi uppercase transition hover:bg-moss-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss-600"
      >
        {dict.notFound.cta}
      </Link>
    </main>
  )
}
