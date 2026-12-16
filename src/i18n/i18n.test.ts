import { describe, expect, it } from 'vitest'

import { en } from './locales/en'
import { es } from './locales/es'
import { ja } from './locales/ja'
import { ko } from './locales/ko'
import { pt } from './locales/pt'
import { zh } from './locales/zh'
import { SUPPORTED_LANGUAGES, type TranslationDictionary } from './types'

const ALL_DICTIONARIES: Record<string, TranslationDictionary> = { pt, en, es, ja, zh, ko }

function collectLeafStrings(obj: unknown, prefix = ''): { path: string; value: string }[] {
  const results: { path: string; value: string }[] = []
  if (typeof obj === 'string') {
    results.push({ path: prefix, value: obj })
  } else if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      results.push(...collectLeafStrings(item, `${prefix}[${idx}]`))
    })
  } else if (obj && typeof obj === 'object') {
    Object.entries(obj).forEach(([key, val]) => {
      results.push(...collectLeafStrings(val, prefix ? `${prefix}.${key}` : key))
    })
  }
  return results
}

describe('i18n dictionaries', () => {
  it('supports 6 languages (pt, en, es, ja, zh, ko) with SVG flag codes', () => {
    expect(SUPPORTED_LANGUAGES).toHaveLength(6)
    expect(SUPPORTED_LANGUAGES.map((l) => l.code)).toEqual(['pt', 'en', 'es', 'ja', 'zh', 'ko'])
  })

  it('has complete, non-empty strings across all 6 locale dictionaries', () => {
    const ptLeaves = collectLeafStrings(pt)
    expect(ptLeaves.length).toBeGreaterThan(200)

    for (const [locale, dict] of Object.entries(ALL_DICTIONARIES)) {
      const leaves = collectLeafStrings(dict)
      expect(leaves.length, `Locale ${locale} leaf count mismatch`).toBe(ptLeaves.length)
      for (const leaf of leaves) {
        expect(
          leaf.value.trim().length,
          `Empty translation at ${locale}.${leaf.path}`
        ).toBeGreaterThan(0)
      }
    }
  })
})
