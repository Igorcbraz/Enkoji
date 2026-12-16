import { EXTERNAL_LINKS } from '@/data/links'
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
        streetAddress: SITE.address.street,
        addressLocality: SITE.address.city,
        addressRegion: SITE.address.region,
        addressCountry: SITE.address.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: SITE.geo.latitude,
        longitude: SITE.geo.longitude,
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
  ]
}
