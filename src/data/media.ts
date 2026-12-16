import { EXTERNAL_LINKS } from './links'

export interface CreatorSpotlight {
  id: string
  creatorName: string
  handle: string
  category: string
  title: string
  summary: string
  href: string
  platform: 'instagram' | 'youtube'
  thumbnailKey: 'globoSp1' | 'reelYanBadachu' | 'sakuraFachada' | 'diversidade'
}

export type PartnerBadgeKind =
  'tv' | 'video' | 'camera' | 'compass' | 'newspaper' | 'landmark' | 'instagram' | 'youtube'

export interface CommunityCredit {
  name: string
  handle: string
  role: string
  href: string
  iconKind: PartnerBadgeKind
}

export const MEDIA_CONTENT = {
  id: 'media',
  badge: 'Gratidão & Créditos · Criadores e Imprensa',
  title: 'A quem ajuda a',
  titleItalic: 'compartilhar o caminho',
  caption:
    'Nossa profunda gratidão aos criadores de conteúdo, fotógrafos, jornalistas e visitantes que registram com respeito a história, a arquitetura e a quietude do Templo Enkoji.',
  tourismBadge: 'Certificado CADASTUR · Guia de Religiões Orientais (Setur-SP)',
  featuredCreatorVideo: {
    id: 'portal-meu-retiro-historia',
    youtubeId: 'CLfCsoHFjbI',
    creator: 'Portal Meu Retiro',
    title: 'Poucos têm conhecimento da história do Enkoji e Kinkaku-ji',
    subtitle:
      'Documentário especial produzido pelo Portal Meu Retiro resgatando a origem do Templo Enkoji, o legado do Rev. Tensho Ohata e os laços com o Kinkaku-ji em Itapecerica da Serra.',
    creditLabel: 'Produção & Crédito · Portal Meu Retiro',
    creatorHref: EXTERNAL_LINKS.socialMedia.meuRetiro,
    youtubeChannelHref: EXTERNAL_LINKS.socialMedia.youtube,
  },
  spotlights: [
    {
      id: 'tv-globo-sp1',
      creatorName: 'TV Globo · SPTV / SP1',
      handle: 'Lorena Vale & Paulistar',
      category: 'Imprensa',
      title: 'Guia de Religiões Orientais em São Paulo',
      summary:
        'Reportagem especial destacando o Templo Enkoji e a rota de turismo religioso de Itapecerica da Serra.',
      href: 'https://www.instagram.com/reel/DakjiK2hvac/',
      platform: 'instagram',
      thumbnailKey: 'globoSp1',
    },
    {
      id: 'yan-badachu',
      creatorName: 'Yan Badachu & Ronaldo Rimondini',
      handle: '@yanbadachu · @ronaldo.rimondini',
      category: 'Cinema & Drone',
      title: 'Filme contemplativo & vistas aéreas do templo',
      summary:
        'Montagem sensível captando o bambuzal, os sinos, as carpas koi, o altar e a mata ao redor do Enkoji.',
      href: 'https://www.instagram.com/p/C0ACbOpP-es/',
      platform: 'instagram',
      thumbnailKey: 'reelYanBadachu',
    },
    {
      id: 'mark-lopes-turismo',
      creatorName: 'Mark Lopes & Turismo Itapecerica',
      handle: '@marklopesfotos · @turismoitapecerica',
      category: 'Fotografia Sakura',
      title: 'Ensaio oficial da florada das cerejeiras',
      summary:
        'Registros poéticos da breve temporada de sakura emoldurando as lanternas de pedra e a fachada do templo.',
      href: 'https://www.instagram.com/p/DNqkCx5O9-2/?img_index=1',
      platform: 'instagram',
      thumbnailKey: 'sakuraFachada',
    },
    {
      id: 'hebert-santos',
      creatorName: 'Hebert Santos',
      handle: '@hebertsantos_retrato',
      category: 'Retrato & Diversidade',
      title: 'Igualdade e presença no Budismo Zen',
      summary:
        'Retratos celebrando a diversidade humana e o acolhimento universal nos jardins do Templo Enkoji.',
      href: 'https://www.instagram.com/p/Cz3Z3pOupnE/?img_index=1',
      platform: 'instagram',
      thumbnailKey: 'diversidade',
    },
  ] satisfies readonly CreatorSpotlight[],
  communityCredits: [
    {
      name: 'TV Globo · SP1',
      handle: 'Paulistar & SPTV',
      role: 'Turismo Religioso',
      href: 'https://www.instagram.com/reel/DakjiK2hvac/',
      iconKind: 'tv',
    },
    {
      name: 'Portal Meu Retiro',
      handle: '@portalmeuretiro',
      role: 'Documentário & Retiros',
      href: EXTERNAL_LINKS.socialMedia.meuRetiro,
      iconKind: 'youtube',
    },
    {
      name: 'Setur-SP',
      handle: 'Religiões Orientais',
      role: 'Guia Estadual',
      href: 'https://plataforma.turismo.sp.gov.br/guia-religioes-orientais',
      iconKind: 'landmark',
    },
    {
      name: 'Turismo Itapecerica',
      handle: '@turismoitapecerica',
      role: 'Rota Vale dos Templos',
      href: 'https://www.instagram.com/p/DNqkCx5O9-2/?img_index=1',
      iconKind: 'compass',
    },
    {
      name: 'Yan Badachu',
      handle: '@yanbadachu',
      role: 'Cinema & Drone',
      href: 'https://www.instagram.com/p/C0ACbOpP-es/',
      iconKind: 'video',
    },
    {
      name: 'Mark Lopes',
      handle: '@marklopesfotos',
      role: 'Fotografia Sakura',
      href: 'https://www.instagram.com/p/DNqkCx5O9-2/?img_index=1',
      iconKind: 'camera',
    },
    {
      name: 'Jornal Brasil Nippou',
      handle: '@brasilnippou',
      role: 'Imprensa Nikkei',
      href: 'https://www.instagram.com/p/DAq4zy3pZlH/',
      iconKind: 'newspaper',
    },
    {
      name: 'Mauro Cavalheiro',
      handle: '@mauro.cavalheeiro',
      role: 'Turistando Itapecerica',
      href: 'https://www.instagram.com/reel/DWJlH78jpVx/',
      iconKind: 'instagram',
    },
    {
      name: 'Isa Silva',
      handle: '@isatrips',
      role: 'Guia Vale dos Templos',
      href: 'https://www.instagram.com/reel/DJeyRjgtQkc/',
      iconKind: 'instagram',
    },
    {
      name: 'Deu Certo Itapecerica',
      handle: '@deucertoitap',
      role: 'Tour na Florada',
      href: 'https://www.instagram.com/reel/DNY7QBThGCv/',
      iconKind: 'instagram',
    },
    {
      name: 'Mochila e Movimento',
      handle: '@mochila.emovimento',
      role: 'Vlog na Serra',
      href: 'https://www.instagram.com/reel/DdzeXbuNgJn/',
      iconKind: 'video',
    },
    {
      name: 'Lys Cypriano',
      handle: '@lys.cypriano',
      role: 'Retiro de 1 Dia',
      href: 'https://www.instagram.com/p/DH16VB4OEGP/',
      iconKind: 'instagram',
    },
  ] satisfies readonly CommunityCredit[],
} as const
