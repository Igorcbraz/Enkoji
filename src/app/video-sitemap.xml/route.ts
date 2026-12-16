import { SITE } from '@/data/site'

export const dynamic = 'force-static'

export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>${SITE.url}/</loc>
    <video:video>
      <video:thumbnail_loc>${SITE.url}/opengraph-image</video:thumbnail_loc>
      <video:title>Um Dia no Templo Enkoji — Retiro de Meditação, Yoga e Banho de Floresta</video:title>
      <video:description>Conheça a atmosfera contemplativa do Templo Budista Zen Enkoji em Itapecerica da Serra (SP): Zazen, Yoga, Tai Chi, Banho de Floresta e Mata Atlântica.</video:description>
      <video:player_loc>https://www.youtube.com/embed/Xnja9FNbN-w</video:player_loc>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
    <video:video>
      <video:thumbnail_loc>${SITE.url}/opengraph-image</video:thumbnail_loc>
      <video:title>Sentir o Templo Enkoji — Filme Vertical Contemplativo</video:title>
      <video:description>Registros contemplativos nos jardins do Templo Enkoji em Itapecerica da Serra, por Yan Badachu e Ronaldo Rimondini.</video:description>
      <video:content_loc>${SITE.url}/videos/enkoji-mobile.mp4</video:content_loc>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
    <video:video>
      <video:thumbnail_loc>${SITE.url}/opengraph-image</video:thumbnail_loc>
      <video:title>Poucos têm conhecimento da história do Enkoji e Kinkaku-ji</video:title>
      <video:description>Documentário especial produzido pelo Portal Meu Retiro resgatando a origem do Templo Enkoji, o legado do Rev. Tensho Ohata e os laços com o Kinkaku-ji do Brasil.</video:description>
      <video:player_loc>https://www.youtube.com/embed/CLfCsoHFjbI</video:player_loc>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>
</urlset>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
