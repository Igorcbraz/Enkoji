import './globals.css'

import { GoogleAnalytics } from '@next/third-parties/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import { AmbientScrollCanvas } from '@/components/experience/AmbientScrollCanvas'
import { CinematicCursor } from '@/components/experience/CinematicCursor'
import { SmoothScrollProvider } from '@/components/experience/SmoothScrollProvider'
import { MotionProvider } from '@/components/motion/MotionProvider'
import { SITE } from '@/data/site'
import { I18nProvider } from '@/i18n'
import { cormorant, jakarta, kaushanScript } from '@/lib/fonts'
import { buildStructuredData } from '@/lib/structuredData'

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  applicationName: SITE.name,
  category: 'Spirituality & Cultural Tourism',
  classification: 'Buddhist Temple, Zen Meditation & Contemplative Retreats',
  alternates: {
    canonical: SITE.url,
    languages: {
      'pt-BR': SITE.url,
      en: `${SITE.url}/?lang=en`,
      es: `${SITE.url}/?lang=es`,
      ja: `${SITE.url}/?lang=ja`,
      'zh-CN': `${SITE.url}/?lang=zh`,
      ko: `${SITE.url}/?lang=ko`,
      'x-default': SITE.url,
    },
    types: {
      'application/rss+xml': `${SITE.url}/feed.xml`,
      'application/feed+json': `${SITE.url}/feed.json`,
    },
  },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    alternateLocale: ['en_US', 'es_ES', 'ja_JP', 'zh_CN', 'ko_KR'],
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo192.png', sizes: '192x192', type: 'image/png' },
      { url: '/logo512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/logo192.png', sizes: '192x192', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  const gaTrackingId = process.env.NEXT_PUBLIC_GA_TRACKING_ID
  const structuredData = buildStructuredData()

  return (
    <html
      lang={SITE.language}
      className={`${kaushanScript.variable} ${cormorant.variable} ${jakarta.variable}`}
    >
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-moss-600 focus:px-5 py-2.5 focus:text-xs focus:font-medium focus:tracking-widest focus:text-white focus:uppercase focus:shadow-lg"
        >
          Pular para o conteúdo principal
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <I18nProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              <AmbientScrollCanvas />
              <CinematicCursor />
              <div className="relative z-10">{children}</div>
            </SmoothScrollProvider>
          </MotionProvider>
        </I18nProvider>
        {process.env.VERCEL === '1' ? <SpeedInsights /> : null}
        {gaTrackingId ? <GoogleAnalytics gaId={gaTrackingId} /> : null}
      </body>
    </html>
  )
}
