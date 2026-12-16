import { SITE } from '@/data/site'

export const dynamic = 'force-static'

export function GET() {
  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: SITE.title,
    home_page_url: SITE.url,
    feed_url: `${SITE.url}/feed.json`,
    description: SITE.description,
    language: 'pt-BR',
    icon: `${SITE.url}/logo512.png`,
    favicon: `${SITE.url}/favicon.ico`,
    authors: [{ name: SITE.name, url: SITE.url }],
    items: [
      {
        id: `${SITE.url}/#infos`,
        url: `${SITE.url}/#infos`,
        title: 'Horários de Visitação & Práticas Fixas da Sangha',
        content_text:
          'Segunda a sexta 09h–14h, sábado 09h–12h, domingo 09h–13h. Zazen aos domingos (10h–12h), Caminhada Zen no 1º sábado (8h) e Cerimônia aos Antepassados no 2º domingo.',
      },
      {
        id: `${SITE.url}/caminhadas`,
        url: `${SITE.url}/caminhadas`,
        title: 'Caminhada Zen — Meditação em Movimento até o Templo Enkoji',
        content_text:
          'Jornada mensal gratuita de 4,6 km em ritmo tranquilo, todo 1º sábado do mês, saindo da Caixa d’água (Av. Quinze de Novembro, 22) até o Templo Enkoji em Itapecerica da Serra.',
      },
      {
        id: `${SITE.url}/#retiros`,
        url: `${SITE.url}/#retiros`,
        title: 'Retiros de Um Dia na Mata Atlântica',
        content_text:
          'Experiências contemplativas com Zazen, Kinhin, Yoga, Tai Chi, Sinos Tibetanos, Taiko e Banho de Floresta abertas a iniciantes e praticantes.',
      },
    ],
  }

  return new Response(JSON.stringify(feed, null, 2), {
    headers: {
      'Content-Type': 'application/feed+json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
