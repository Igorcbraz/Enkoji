'use client'

import { Check, ChevronDown } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { CountryFlag } from '@/components/ui/CountryFlag'
import { type Locale, SUPPORTED_LANGUAGES, useI18n } from '@/i18n'

const LATIN_EAST_ASIAN_LABELS: Partial<Record<Locale, Partial<Record<Locale, string>>>> = {
  pt: { ja: 'Japonês', zh: 'Chinês', ko: 'Coreano' },
  en: { ja: 'Japanese', zh: 'Chinese', ko: 'Korean' },
  es: { ja: 'Japonés', zh: 'Chino', ko: 'Coreano' },
}

function getLanguageDisplayLabel(
  target: Locale,
  activeLocale: Locale,
  nativeLabel: string
): string {
  return LATIN_EAST_ASIAN_LABELS[activeLocale]?.[target] ?? nativeLabel
}

interface LanguageSelectorProps {
  align?: 'left' | 'right'
  className?: string
}

/**
 * Flat Zen language selector with vector SVG flags (never emojis).
 * Designed to sit cleanly to the left of the Contribuição button in the Navbar.
 * Shows full native language name on desktop (`lg+`) and compact code on mobile.
 */
export function LanguageSelector({ align = 'right', className = '' }: LanguageSelectorProps) {
  const { locale, setLocale, dict } = useI18n()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const activeLanguage =
    SUPPORTED_LANGUAGES.find((item) => item.code === locale) ?? SUPPORTED_LANGUAGES[0]!
  const activeDisplayLabel = getLanguageDisplayLabel(
    activeLanguage.code,
    locale,
    activeLanguage.nativeLabel
  )

  return (
    <div ref={rootRef} className={`relative inline-block text-left ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`${activeDisplayLabel} — ${dict.nav.selectLanguage}`}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="group inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-transparent px-2.5 text-xs font-medium text-moss-800/90 transition-colors duration-200 hover:bg-moss-500/10 hover:text-moss-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss-600"
      >
        <CountryFlag code={activeLanguage.flagCode} label={activeDisplayLabel} size="sm" />
        <span className="hidden whitespace-nowrap tracking-[0.03em] lg:inline">
          {activeDisplayLabel}
        </span>
        <span className="whitespace-nowrap tracking-[0.04em] lg:hidden">
          {activeLanguage.shortLabel}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-moss-700/70 transition-transform duration-200 ${
            open ? 'rotate-180 text-moss-900' : 'group-hover:text-moss-900'
          }`}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <m.div
            role="listbox"
            aria-label={dict.nav.selectLanguage}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute ${
              align === 'right' ? 'right-0' : 'left-0'
            } z-50 mt-2 w-44 origin-top-right rounded-xl bg-washi/96 p-1.5 shadow-[0_18px_46px_rgba(42,55,31,0.16)] ring-1 ring-moss-500/12 backdrop-blur-xl`}
          >
            {SUPPORTED_LANGUAGES.map((lang) => {
              const isSelected = lang.code === locale
              const displayLabel = getLanguageDisplayLabel(lang.code, locale, lang.nativeLabel)
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setLocale(lang.code)
                    setOpen(false)
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                    isSelected
                      ? 'bg-moss-500/12 font-semibold text-moss-900'
                      : 'text-ink-soft hover:bg-moss-500/8 hover:text-moss-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <CountryFlag code={lang.flagCode} label={displayLabel} size="sm" />
                    <span>{displayLabel}</span>
                  </span>
                  {isSelected ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-moss-600" aria-hidden="true" />
                  ) : null}
                </button>
              )
            })}
          </m.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
