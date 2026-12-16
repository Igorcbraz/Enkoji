import type { Metadata } from 'next'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { LegalPageContent } from '@/components/sections/LegalPageContent'
import { SITE } from '@/data/site'
import { buildBreadcrumbStructuredData } from '@/lib/structuredData'

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Política de Privacidade e conformidade com a LGPD (Lei 13.709/2018) do site oficial do Templo Enkoji em Itapecerica da Serra (SP).',
  alternates: {
    canonical: `${SITE.url}/privacidade`,
  },
}

export default function PrivacidadePage() {
  const breadcrumb = buildBreadcrumbStructuredData('Política de Privacidade', '/privacidade')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />
      <LegalPageContent kind="privacy" />
      <Footer />
    </>
  )
}
