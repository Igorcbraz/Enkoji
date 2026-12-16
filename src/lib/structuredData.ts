import { CAMINHADA_ROUTE_META } from '@/data/caminhadaRoute'
import { FAQ_CONTENT } from '@/data/faq'
import { EXTERNAL_LINKS } from '@/data/links'
import { DEFAULT_RATING_SUMMARY } from '@/data/reviews'
import { SITE } from '@/data/site'
import { SUPPORTED_LANGUAGES } from '@/i18n/types'

export function buildStructuredData() {
  const templeId = `${SITE.url}/#temple`

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BuddhistTemple',
      '@id': templeId,
      name: SITE.name,
      alternateName: ['Enkoji — Templo Budista Zen', '円光寺', 'Templo do Círculo Luminoso'],
      description: SITE.description,
      url: SITE.url,
      logo: `${SITE.url}/logo512.png`,
      image: `${SITE.url}/opengraph-image`,
      email: SITE.email,
      telephone: SITE.phone,
      foundingDate: '2001',
      isAccessibleForFree: true,
      publicAccess: true,
      hasMap: EXTERNAL_LINKS.track.maps,
      award: 'Certificado CADASTUR · Guia de Religiões Orientais de São Paulo (Setur-SP)',
      availableLanguage: ['Portuguese', 'English', 'Spanish', 'Japanese', 'Chinese', 'Korean'],
      founder: {
        '@type': 'Person',
        name: 'Rev. Tensho Ohata',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${SITE.address.street} — ${SITE.address.neighborhood}`,
        postalCode: SITE.address.postalCode,
        addressLocality: SITE.address.city,
        addressRegion: SITE.address.region,
        addressCountry: SITE.address.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE.geo.latitude,
        longitude: SITE.geo.longitude,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: DEFAULT_RATING_SUMMARY.rating,
        reviewCount: DEFAULT_RATING_SUMMARY.reviewCount,
        bestRating: 5,
        worstRating: 1,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '14:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: '09:00',
          closes: '12:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Sunday',
          opens: '09:00',
          closes: '13:00',
        },
      ],
      sameAs: [
        EXTERNAL_LINKS.socialMedia.instagram,
        EXTERNAL_LINKS.socialMedia.facebook,
        EXTERNAL_LINKS.socialMedia.youtube,
        EXTERNAL_LINKS.socialMedia.tripadvisor,
        EXTERNAL_LINKS.socialMedia.shop,
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.title,
      description: SITE.description,
      inLanguage: SUPPORTED_LANGUAGES.map((l) => l.htmlLang),
      publisher: {
        '@id': templeId,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${SITE.url}/#faq`,
      mainEntity: FAQ_CONTENT.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      '@id': `${SITE.url}/#showcase-video`,
      name: 'Um Dia no Templo Enkoji — Retiro de Meditação, Yoga e Banho de Floresta',
      description:
        'Apresentação contemplativa de um dia de retiro no Templo Budista Zen Enkoji em Itapecerica da Serra (SP), em meio à Mata Atlântica.',
      thumbnailUrl: `${SITE.url}/opengraph-image`,
      uploadDate: '2024-06-01T09:00:00-03:00',
      contentUrl: `${SITE.url}/videos/enkoji-mobile.mp4`,
      embedUrl: 'https://www.youtube.com/embed/Xnja9FNbN-w',
      publisher: {
        '@id': templeId,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: SITE.name,
          item: SITE.url,
        },
      ],
    },
  ]
}

export function buildCaminhadasStructuredData() {
  const templeId = `${SITE.url}/#temple`

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristAttraction',
      '@id': `${SITE.url}/caminhadas#trail`,
      name: 'Caminhada Zen — Meditação em Movimento até o Templo Enkoji',
      description: `Caminhada contemplativa mensal gratuita de ${CAMINHADA_ROUTE_META.distanceDisplay} em Itapecerica da Serra (SP), todo 1º sábado do mês, saindo às 8h da Caixa d'água (Av. Quinze de Novembro, 22) até o Templo Enkoji, finalizando com meditação guiada.`,
      url: `${SITE.url}/caminhadas`,
      image: `${SITE.url}/opengraph-image`,
      isAccessibleForFree: true,
      publicAccess: true,
      touristType: ['Iniciantes em meditação', 'Famílias', 'Turismo religioso e contemplativo'],
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE.geo.latitude,
        longitude: SITE.geo.longitude,
      },
      containedInPlace: {
        '@id': templeId,
      },
    },
    buildBreadcrumbStructuredData('Caminhada Zen', '/caminhadas'),
  ]
}

export function buildBreadcrumbStructuredData(pageTitle: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE.name,
        item: SITE.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: pageTitle,
        item: `${SITE.url}${path}`,
      },
    ],
  }
}
