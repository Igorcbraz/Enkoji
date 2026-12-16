import type { Metadata } from 'next'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { LegalPageContent } from '@/components/sections/LegalPageContent'
import { SITE } from '@/data/site'
import { buildBreadcrumbStructuredData } from '@/lib/structuredData'

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description:
    'Termos de Uso, propriedade intelectual e orientações informativas do site oficial do Templo Enkoji.',
  alternates: {
    canonical: `${SITE.url}/termos`,
  },
}

export default function TermosPage() {
  const breadcrumb = buildBreadcrumbStructuredData('Termos de Uso', '/termos')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Navbar />
      <LegalPageContent kind="terms" />
      <Footer />
    </>
  )
}
