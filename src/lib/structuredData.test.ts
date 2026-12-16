import { describe, expect, it } from 'vitest'

import { buildStructuredData } from './structuredData'

describe('buildStructuredData', () => {
  it('generates valid BuddhistTemple, WebSite, and FAQPage JSON-LD schemas', () => {
    const schemas = buildStructuredData()

    expect(schemas).toHaveLength(3)

    const temple = schemas[0]
    const website = schemas[1]
    const faq = schemas[2]

    expect(temple?.['@type']).toBe('BuddhistTemple')
    expect(temple?.name).toBe('Templo Enkoji')
    expect(temple?.address?.addressLocality).toBe('Itapecerica da Serra')
    expect(temple?.openingHoursSpecification).toHaveLength(3)

    expect(website?.['@type']).toBe('WebSite')
    expect(website?.inLanguage).toBe('pt-BR')

    expect(faq?.['@type']).toBe('FAQPage')
    expect(Array.isArray(faq?.mainEntity)).toBe(true)
    expect(faq?.mainEntity?.length).toBeGreaterThanOrEqual(5)
  })
})
