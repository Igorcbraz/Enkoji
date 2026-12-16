'use client'

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

import { pt } from './locales/pt'
import {
  type Locale,
  SUPPORTED_LANGUAGES,
  type TranslationDictionary,
  VALID_LOCALES,
} from './types'

export type { LanguageOption, Locale, TranslationDictionary } from './types'
export { SUPPORTED_LANGUAGES, VALID_LOCALES } from './types'

const STORAGE_KEY = 'enkoji_lang'

interface I18nContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  dict: TranslationDictionary
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'pt',
  setLocale: () => {},
  dict: pt,
})

const localeLoaders: Record<Exclude<Locale, 'pt'>, () => Promise<TranslationDictionary>> = {
  en: () => import('./locales/en').then((m) => m.en),
  es: () => import('./locales/es').then((m) => m.es),
  ja: () => import('./locales/ja').then((m) => m.ja),
  zh: () => import('./locales/zh').then((m) => m.zh),
  ko: () => import('./locales/ko').then((m) => m.ko),
}

function safeReadStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeWriteStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // ignore private browsing / storage quota errors
  }
}

function isValidLocale(value: string | null): value is Locale {
  return value !== null && (VALID_LOCALES as readonly string[]).includes(value)
}

function detectBrowserLocale(): Locale {
  const nav = navigator.language?.toLowerCase() ?? ''
  const prefix = nav.split('-')[0] ?? ''
  if (prefix === 'pt') return 'pt'
  if (prefix === 'en') return 'en'
  if (prefix === 'es') return 'es'
  if (prefix === 'ja') return 'ja'
  if (prefix === 'zh') return 'zh'
  if (prefix === 'ko') return 'ko'
  return 'pt'
}

export function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return Object.entries(vars).reduce(
    (acc, [key, value]) => acc.replaceAll(`{${key}}`, String(value)),
    template
  )
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt')
  const [cache, setCache] = useState<Partial<Record<Locale, TranslationDictionary>>>({ pt })
  const cacheRef = useRef<Partial<Record<Locale, TranslationDictionary>>>({ pt })
  const requestIdRef = useRef(0)
  const initializedRef = useRef(false)

  const applyLocale = useCallback((nextLocale: Locale, persist: boolean) => {
    const reqId = ++requestIdRef.current
    if (persist) {
      safeWriteStorage(STORAGE_KEY, nextLocale)
    }

    const commit = (loaded?: TranslationDictionary) => {
      if (reqId !== requestIdRef.current) return
      if (loaded) {
        cacheRef.current = { ...cacheRef.current, [nextLocale]: loaded }
        setCache(cacheRef.current)
      }
      setLocaleState(nextLocale)

      const langMeta = SUPPORTED_LANGUAGES.find((item) => item.code === nextLocale)
      if (langMeta && typeof document !== 'undefined') {
        document.documentElement.lang = langMeta.htmlLang
        const activeDict = loaded ?? cacheRef.current[nextLocale] ?? pt
        const path = window.location.pathname
        if (path.startsWith('/caminhadas')) {
          document.title = activeDict.meta.caminhadasTitle
        } else if (path.startsWith('/privacidade')) {
          document.title = activeDict.meta.privacyTitle
        } else if (path.startsWith('/termos')) {
          document.title = activeDict.meta.termsTitle
        } else {
          document.title = activeDict.meta.homeTitle
        }
      }
    }

    if (cacheRef.current[nextLocale]) {
      commit()
    } else if (nextLocale !== 'pt') {
      void localeLoaders[nextLocale]()
        .then((dictionary) => commit(dictionary))
        .catch(() => {})
    }
  }, [])

  useEffect(() => {
    if (initializedRef.current || typeof window === 'undefined') return
    initializedRef.current = true

    const params = new URLSearchParams(window.location.search)
    const queryLang = params.get('lang')?.toLowerCase() ?? null
    if (isValidLocale(queryLang)) {
      applyLocale(queryLang, true)
      return
    }

    const saved = safeReadStorage(STORAGE_KEY)
    if (isValidLocale(saved)) {
      if (saved !== 'pt') applyLocale(saved, false)
      return
    }

    const detected = detectBrowserLocale()
    if (detected !== 'pt') {
      applyLocale(detected, false)
    }
  }, [applyLocale])

  const setLocale = useCallback(
    (next: Locale) => {
      applyLocale(next, true)
    },
    [applyLocale]
  )

  const dict = cache[locale] ?? pt

  return <I18nContext.Provider value={{ locale, setLocale, dict }}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  return useContext(I18nContext)
}
