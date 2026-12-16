import { describe, expect, it } from 'vitest'

import {
  buildBreadcrumbStructuredData,
  buildCaminhadasStructuredData,
  buildStructuredData,
} from './structuredData'

describe('buildStructuredData', () => {
  it('generates valid BuddhistTemple, WebSite, FAQPage, VideoObject, and BreadcrumbList JSON-LD schemas', () => {
    const schemas = buildStructuredData()

    expect(schemas).toHaveLength(5)

    const temple = schemas[0]
    const website = schemas[1]
    const faq = schemas[2]
    const video = schemas[3]
    const breadcrumb = schemas[4]

    expect(temple?.['@type']).toBe('BuddhistTemple')
    expect(temple?.name).toBe('Templo Enkoji')
    expect(temple?.address?.addressLocality).toBe('Itapecerica da Serra')
    expect(temple?.openingHoursSpecification).toHaveLength(3)

    expect(website?.['@type']).toBe('WebSite')
    expect(website?.inLanguage).toEqual(['pt-BR', 'en', 'es', 'ja', 'zh-CN', 'ko'])

    expect(faq?.['@type']).toBe('FAQPage')
    expect(Array.isArray(faq?.mainEntity)).toBe(true)
    expect(faq?.mainEntity?.length).toBeGreaterThanOrEqual(5)

    expect(video?.['@type']).toBe('VideoObject')
    expect(breadcrumb?.['@type']).toBe('BreadcrumbList')
  })

  it('generates Caminhada Zen TouristAttraction and BreadcrumbList schemas', () => {
    const schemas = buildCaminhadasStructuredData()
    expect(schemas).toHaveLength(2)
    expect(schemas[0]?.['@type']).toBe('TouristAttraction')
    expect(schemas[1]?.['@type']).toBe('BreadcrumbList')
  })

  it('generates BreadcrumbList for secondary pages', () => {
    const breadcrumb = buildBreadcrumbStructuredData('Política de Privacidade', '/privacidade')
    expect(breadcrumb['@type']).toBe('BreadcrumbList')
    expect(breadcrumb.itemListElement).toHaveLength(2)
  })
})
