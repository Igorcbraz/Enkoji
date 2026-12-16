import type { MetadataRoute } from 'next'

import { SITE } from '@/data/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: SITE.title,
    short_name: SITE.shortName,
    description: SITE.description,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: SITE.backgroundColor,
    theme_color: SITE.themeColor,
    lang: SITE.language,
    categories: ['lifestyle', 'spirituality', 'travel', 'education'],
    icons: [
      {
        src: '/favicon.ico',
        sizes: '64x64 32x32 24x24 16x16',
        type: 'image/x-icon',
      },
      {
        src: '/logo192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/logo512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  }
}
