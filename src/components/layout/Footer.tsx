'use client'

import Link from 'next/link'

import { EnkojiLogo } from '@/components/ui/EnkojiLogo'
import { SITE } from '@/data/site'
import { useI18n } from '@/i18n'

export function Footer() {
  const { dict } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="relative px-6 pt-8 pb-14 text-center sm:px-12">
      <div className="mx-auto flex max-w-screen-2xl flex-col items-center gap-5">
        <span aria-hidden="true" className="h-px w-24 bg-moss-500/20" />
        <EnkojiLogo className="h-11 opacity-85" />
        <p className="text-xs tracking-[0.14em] text-ink-muted">
          © {year} {SITE.name} · Vale dos Templos · {SITE.address.city}, {SITE.address.region} ·{' '}
          {dict.footer.sinceText}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] tracking-[0.12em] text-ink-muted">
          <Link href="/privacidade" className="transition hover:text-moss-700">
            {dict.footer.privacy}
          </Link>
          <span aria-hidden="true" className="opacity-40">
            ·
          </span>
          <Link href="/termos" className="transition hover:text-moss-700">
            {dict.footer.terms}
          </Link>
        </div>
      </div>
    </footer>
  )
}
