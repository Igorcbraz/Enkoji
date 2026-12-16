import { SITE } from '@/data/site'

export const dynamic = 'force-static'

export function GET() {
  const updated = new Date().toUTCString()

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE.title}</title>
    <link>${SITE.url}</link>
    <description>${SITE.description}</description>
    <language>pt-BR</language>
    <lastBuildDate>${updated}</lastBuildDate>
    <atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml" />
    <item>
      <title>Templo Enkoji — Práticas de Zazen, Horários e Visitação</title>
      <link>${SITE.url}/#infos</link>
      <guid>${SITE.url}/#infos</guid>
      <description>Visitação de segunda a sexta (9h–14h), sábado (9h–12h) e domingo (9h–13h). Zazen aos domingos das 10h às 12h e Cerimônia aos Antepassados no 2º domingo.</description>
    </item>
    <item>
      <title>Caminhada Zen — Meditação em Movimento (4,6 km · Gratuita)</title>
      <link>${SITE.url}/caminhadas</link>
      <guid>${SITE.url}/caminhadas</guid>
      <description>Todo 1º sábado do mês, saída às 8h da Caixa d'água (Av. Quinze de Novembro, 22) até o Templo Enkoji, aberta a iniciantes e todas as idades, encerrando com meditação guiada.</description>
    </item>
    <item>
      <title>Retiros de Um Dia na Mata Atlântica</title>
      <link>${SITE.url}/#retiros</link>
      <guid>${SITE.url}/#retiros</guid>
      <description>Imersões contemplativas guiadas pelos monges do Enkoji: Zazen, Kinhin, Yoga, Tai Chi, Banho de Floresta, Mizen e musicoterapia.</description>
    </item>
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
