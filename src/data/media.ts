import { EXTERNAL_LINKS } from './links'

export interface FeaturedVideo {
  id: string
  title: string
  subtitle: string
  duration: string
  channelLabel: string
  /**
   * Preencha com o ID do vídeo do YouTube (ex: "dQw4w9WgXcQ") para ativar
   * reprodução inline sob demanda (Lite YouTube Embed). Quando vazio,
   * abre o canal oficial do Templo Enkoji no YouTube.
   */
  youtubeId?: string
  href: string
  thumbnailKey: 'templeTwilight' | 'altarCeremony' | 'templeFront'
}

export interface VisitorReel {
  id: string
  title: string
  authorHandle: string
  category: string
  quote: string
  href: string
  thumbnailKey: 'sakuraTunnel' | 'buddhaBronze' | 'templeFront' | 'templeTwilight'
}

export const MEDIA_CONTENT = {
  id: 'media',
  badge: 'YouTube & Instagram',
  title: 'Vozes e imagens',
  titleItalic: 'em movimento',
  caption:
    'Acompanhe ensinamentos do Dharma no YouTube oficial e relatos reais de quem viveu um dia de silêncio e natureza no Templo Enkoji.',
  tourismBadge: 'Rota de Turismo Religioso · Itapecerica da Serra (Vale dos Templos)',
  featuredVideo: {
    id: 'enkoji-youtube-featured',
    title: 'A rotina do silêncio, Zazen e ensinamentos no Templo Enkoji',
    subtitle:
      'Palestras do Dharma, introdução à meditação sentada e registros da vida no templo em meio à Mata Atlântica.',
    duration: 'Canal Oficial · YouTube',
    channelLabel: '@enkojitemplo',
    youtubeId: undefined,
    href: EXTERNAL_LINKS.socialMedia.youtube,
    thumbnailKey: 'altarCeremony',
  } satisfies FeaturedVideo,
  visitorReels: [
    {
      id: 'reel-1',
      title: 'Um dia de retiro na serra',
      authorHandle: '@temploenkoji',
      category: 'Retiro de 1 Dia',
      quote: 'Zazen, caminhada consciente e silêncio entre as árvores da Mata Atlântica.',
      href: EXTERNAL_LINKS.socialMedia.instagram,
      thumbnailKey: 'sakuraTunnel',
    },
    {
      id: 'reel-2',
      title: 'Som ancestral & presença',
      authorHandle: '@temploenkoji',
      category: 'Musicoterapia',
      quote: 'Sinos tibetanos, taiko e escuta profunda conduzidos no salão principal.',
      href: EXTERNAL_LINKS.socialMedia.instagram,
      thumbnailKey: 'buddhaBronze',
    },
    {
      id: 'reel-3',
      title: 'Relatos de quem visitou',
      authorHandle: 'Comunidade · IG',
      category: 'Depoimentos',
      quote: 'Registros e impressões compartilhados pelos visitantes no Vale dos Templos.',
      href: EXTERNAL_LINKS.socialMedia.instagram,
      thumbnailKey: 'templeFront',
    },
  ] satisfies readonly VisitorReel[],
} as const
