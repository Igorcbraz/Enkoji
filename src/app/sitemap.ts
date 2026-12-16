import type { MetadataRoute } from 'next'

import { SITE } from '@/data/site'

function buildLanguageAlternates(path: string) {
  const base = `${SITE.url}${path}`
  const sep = path === '' ? '/?' : '?'
  return {
    languages: {
      'pt-BR': base,
      en: `${base}${sep}lang=en`,
      es: `${base}${sep}lang=es`,
      ja: `${base}${sep}lang=ja`,
      'zh-CN': `${base}${sep}lang=zh`,
      ko: `${base}${sep}lang=ko`,
    },
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: SITE.url,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
      images: [`${SITE.url}/opengraph-image`],
      alternates: buildLanguageAlternates(''),
    },
    {
      url: `${SITE.url}/caminhadas`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
      images: [`${SITE.url}/opengraph-image`],
      alternates: buildLanguageAlternates('/caminhadas'),
    },
    {
      url: `${SITE.url}/privacidade`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE.url}/termos`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
