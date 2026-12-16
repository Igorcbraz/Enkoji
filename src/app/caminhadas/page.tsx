import type { Metadata } from 'next'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { CaminhadasPageContent } from '@/components/sections/CaminhadasPageContent'
import { SITE } from '@/data/site'
import { buildCaminhadasStructuredData } from '@/lib/structuredData'

export const metadata: Metadata = {
  title: 'Caminhada Zen — Meditação em Movimento até o Templo Enkoji',
  description:
    'Participe da Caminhada Zen mensal do Templo Enkoji em Itapecerica da Serra: gratuita, aberta a todos, todo 1º sábado do mês, saída às 8h (4,6 km da Caixa d’água ao templo) com meditação guiada na chegada.',
  alternates: {
    canonical: `${SITE.url}/caminhadas`,
    languages: {
      'pt-BR': `${SITE.url}/caminhadas`,
      en: `${SITE.url}/caminhadas?lang=en`,
      es: `${SITE.url}/caminhadas?lang=es`,
      ja: `${SITE.url}/caminhadas?lang=ja`,
      'zh-CN': `${SITE.url}/caminhadas?lang=zh`,
      ko: `${SITE.url}/caminhadas?lang=ko`,
      'x-default': `${SITE.url}/caminhadas`,
    },
  },
  openGraph: {
    title: 'Caminhada Zen — Meditação em Movimento até o Templo Enkoji',
    description:
      'Caminhada mensal gratuita de 4,6 km todo 1º sábado do mês até o Templo Enkoji em Itapecerica da Serra, encerrando com meditação guiada.',
    url: `${SITE.url}/caminhadas`,
    type: 'website',
  },
}

export default function CaminhadasPage() {
  const structuredData = buildCaminhadasStructuredData()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <CaminhadasPageContent />
      <Footer />
    </>
  )
}
