import { FAQ_CONTENT } from '@/data/faq'
import { EXTERNAL_LINKS } from '@/data/links'
import { DEFAULT_RATING_SUMMARY } from '@/data/reviews'
import { SITE } from '@/data/site'

export function buildStructuredData() {
  const templeId = `${SITE.url}/#temple`

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BuddhistTemple',
      '@id': templeId,
      name: SITE.name,
      alternateName: 'Enkoji — Templo Budista Zen',
      description: SITE.description,
      url: SITE.url,
      logo: `${SITE.url}/logo512.png`,
      image: `${SITE.url}/opengraph-image`,
      email: SITE.email,
      telephone: SITE.phone,
      foundingDate: '2001',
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
      inLanguage: SITE.language,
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
  ]
}
