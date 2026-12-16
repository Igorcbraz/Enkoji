import { EXTERNAL_LINKS } from './links'

export interface NavItem {
  label: string
  href: string
  index: string
  mobileOnly?: boolean
}

export const NAV_ITEMS: readonly NavItem[] = [
  { index: '01', label: 'Visitação', href: '#infos' },
  { index: '02', label: 'Caminhada Zen', href: '/caminhadas' },
  { index: '03', label: 'Retiros', href: '#retiros' },
  { index: '04', label: 'Galeria', href: '#gallery' },
  { index: '05', label: 'Depoimentos', href: '#reviews' },
  { index: '06', label: 'Dúvidas', href: '#faq' },
] as const

export const HERO_CONTENT = {
  eyebrow: '円光寺 · Templo do Círculo Luminoso · Itapecerica da Serra, SP',
  title: 'Templo Enkoji',
  subtitleItalic: 'O silêncio vivo da Mata Atlântica.',
  description:
    'Um santuário sustentável da tradição budista japonesa Sōtō Zen, cercado por mata nativa, fauna silvestre e o clima serrano ameno — um refúgio dedicado à meditação, à presença e ao cultivo da paz interior.',
  primaryCtaLabel: 'Planejar visita',
  primaryCtaHref: '#infos',
  secondaryCtaLabel: 'Junte-se a nós',
  secondaryCtaHref: EXTERNAL_LINKS.joinUs,
  secondaryCtaAnalyticsKey: 'joinUs',
  telemetry: [
    { label: 'Significado', value: '円光寺 · Círculo Luminoso' },
    { label: 'Construção', value: '1991 — 2001' },
    { label: 'Localização', value: 'Itapecerica da Serra · SP' },
    { label: 'Coordenadas', value: '23°44\'44"S · 46°51\'58"W' },
  ],
} as const

export const VISIT_CONTENT = {
  id: 'infos',
  chapter: '01 / 06',
  badge: 'Práticas, horários e rotas',
  title: 'Venha nos',
  titleItalic: 'visitar',
  caption:
    'O Enkoji funciona em horário restrito voltado às práticas contemplativas, cerimônias da sangha e agendamentos de grupos.',
  scheduleNote:
    'Para confirmar a programação da semana, datas de retiros ou agendar grupos, consulte o Instagram @temploenkoji ou nossos grupos oficiais no WhatsApp.',
  cards: [
    {
      id: 'schedule',
      number: '01',
      icon: 'clock',
      title: 'Horários de Visitação',
      summary: 'Aberto ao público para visitação contemplativa e práticas da sangha.',
      lines: [
        { day: 'Segunda a sexta', hours: '09h às 14h' },
        { day: 'Sábado', hours: '09h às 12h' },
        { day: 'Domingo', hours: '09h às 13h' },
      ],
      practices: [
        { day: 'Zazen (meditação)', hours: 'Domingos · 10h às 12h' },
        { day: 'Caminhada Zen', hours: '1º sábado · 8h', href: '/caminhadas' },
        { day: 'Cerimônia aos Antepassados', hours: '2º domingo do mês' },
        { day: 'Visitas em grupo', hours: 'Mediante agendamento' },
      ],
      buttonLabel: 'Ver programação',
      href: EXTERNAL_LINKS.schedule,
      analyticsKey: 'schedule',
      cursorLabel: 'AGENDA',
    },
    {
      id: 'retreat',
      number: '02',
      icon: 'users',
      title: 'Retiros & Vivências',
      summary:
        'Retiros de 1 dia abertos a iniciantes e praticantes: Zazen, Yoga, Tai Chi, Banho de Floresta, Mizen e musicoterapia em meio à Mata Atlântica.',
      lines: [],
      buttonLabel: 'Conhecer retiros',
      href: EXTERNAL_LINKS.retreat,
      analyticsKey: 'retreat',
      cursorLabel: 'RETIROS',
    },
    {
      id: 'location',
      number: '03',
      icon: 'map-pin',
      title: 'Localização',
      summary:
        'Situado na região do Vale dos Templos (Chácara das Palmeiras), ao lado do Kinkaku-ji do Brasil — com administração independente.',
      lines: [
        {
          day: 'Endereço',
          hours: 'R. Izequias Hengles, 485 · Itapecerica da Serra, SP',
        },
      ],
      buttonLabel: 'Encontrar rotas',
      href: EXTERNAL_LINKS.track.maps,
      analyticsKey: 'track.maps',
      cursorLabel: 'ROTAS',
    },
  ],
} as const

export const HISTORY_CONTENT = {
  id: 'history',
  chapter: '02 / 06',
  badge: 'Crônica e propósito',
  title: 'Uma década esculpida em',
  titleItalic: 'silêncio e madeira',
  lead: 'O Enkoji — Templo do Círculo Luminoso — é um templo da tradição budista japonesa Sōtō Zen voltado à transmissão de ensinamentos e práticas meditativas no Brasil.',
  paragraphs: [
    'Idealizado por seu fundador e primeiro abade, o Rev. Tensho Ohata (nascido em 1918 no Japão e falecido em 2017), o templo teve suas obras iniciadas em 1991 para acolher com plenitude a crescente comunidade e os serviços religiosos nascidos da atuação do reverendo junto ao Kinkaku-ji.',
    'A construção atravessou dez anos de dedicação silenciosa até a inauguração oficial em 2001 — cerimônia que reuniu autoridades de Itapecerica da Serra, praticantes de diversas regiões do Brasil e convidados vindos do Japão. Hoje o templo também integra o Guia de Religiões Orientais de São Paulo e possui certificação CADASTUR pelo Ministério do Turismo.',
  ],
  milestones: [
    { year: '1918', label: 'Nascimento do Rev. Tensho Ohata no Japão' },
    { year: '1991', label: 'Início da construção do Templo Enkoji na serra' },
    { year: '2001', label: 'Inauguração oficial e abertura à comunidade' },
    { year: 'Hoje', label: 'Mais de duas décadas de Zazen, Caminhada Zen e retiros' },
  ],
  pillars: [
    {
      index: 'I',
      title: 'Missão',
      description:
        'Proporcionar aos visitantes e à sangha caminhos concretos para uma vida Zen, mantendo vivos os ensinamentos da tradição por meio da meditação, do acolhimento humano, da comunicação consciente e de ações sociais.',
    },
    {
      index: 'II',
      title: 'Visão',
      description:
        'Cultivar um espaço singular de conexão e espiritualidade, consolidando o Enkoji como referência da tradição Zen Budista na região de São Paulo.',
    },
    {
      index: 'III',
      title: 'Valores',
      description: 'Princípios que orientam cada gesto dentro e fora do templo.',
      values: [
        'Amor',
        'Espiritualidade',
        'Sustentabilidade',
        'Integridade',
        'Responsabilidade',
        'Excelência',
        'Natureza',
        'Quietude',
        'Abundância',
        'Prosperidade',
      ],
    },
  ],
} as const

export interface MonkMember {
  id: string
  role: string
  years?: string
  name: string
  alt: string
  summary: string
  fullBio: string
  highlights: readonly string[]
  imageKey: 'person1' | 'person2' | 'person3'
}

export const MONKS_CONTENT = {
  id: 'monges',
  chapter: '03 / 06',
  badge: 'Linhagem e condução',
  title: 'Guardiões da',
  titleItalic: 'tradição',
  caption:
    'Os mestres e monges que fundaram, preservam e compartilham a prática do Zen no Templo Enkoji.',
  members: [
    {
      id: 'ohata',
      role: 'Fundador e Primeiro Abade',
      years: '1918 — 2017',
      name: 'Rev. Tensho Ohata',
      alt: 'Retrato do Rev. Tensho Ohata em frente ao templo cercado pela natureza',
      summary:
        'Nascido no Japão em 1918, dedicou sua vida a estabelecer uma ponte viva entre o Zen japonês e a comunidade brasileira, fundando o Templo Enkoji.',
      fullBio:
        'Fundador e primeiro abade do Templo Enkoji, o Rev. Tensho Ohata nasceu no Japão em 1918 e faleceu em 2017. Após anos de atuação religiosa e comunitária junto ao Kinkaku-ji em Itapecerica da Serra, idealizou e conduziu durante uma década (1991–2001) a construção do Enkoji como um santuário dedicado aos ensinamentos e práticas meditativas da tradição Zen.',
      highlights: ['Fundador do Enkoji', 'Primeiro Abade', 'Legado 1918–2017'],
      imageKey: 'person1',
    },
    {
      id: 'marcos-lopes',
      role: 'Coordenador e Monge (Kōhō)',
      name: 'Monge Marcos Lopes',
      alt: 'Retrato do Monge Marcos Lopes sob as cerejeiras em flor no Templo Enkoji',
      summary:
        'Monge Kōhō, coordenador do Enkoji, realizou treinamento monástico de Ango no Japão (Tōshōji) e cerimônia de Zuise em Daihonzan Eiheiji, unindo Zen, música e saúde.',
      fullBio:
        'Coordenador e Monge do Templo Zen Budista Enkoji (nome monástico Kōhō), realizou meses de treinamento monástico de Ango no Templo Tōshōji (Okayama, Japão) e participou da cerimônia tradicional de Zuise nos templos-sede da escola Sōtō Zen, incluindo Daihonzan Eiheiji. Bacharel em Musicoterapia pela FMU e facilitador de círculos de tambores comunitários (RTBrasil), lecionou música no Conservatório Beethoven por mais de 17 anos. Possui formação em Meditação na Saúde pela Unifesp, educação ambiental pelo Senai, ESG pela INBS e atua também como fotógrafo Fine Art e palestrante.',
      highlights: ['Treinamento Sōtō Zen · Japão', 'Meditação · Unifesp', 'Musicoterapia · FMU'],
      imageKey: 'person2',
    },
    {
      id: 'luiz',
      role: 'Monge',
      name: 'Monge Luiz Carlos Rusilo',
      alt: 'Retrato do Monge Luiz Carlos Rusilo em gasshō junto ao incenso no templo',
      summary:
        'Monge do Enkoji, pesquisador e docente universitário cuja trajetória integra ciência, direito ambiental, sustentabilidade e prática Zen.',
      fullBio:
        'Graduado, mestre e doutor em Engenharia de Minas / Mineral pela Escola Politécnica da USP, graduado em Direito pela FD-USP e especialista em Direito Ambiental pela FD-PUCSP, além de contabilista e profissional de Educação Física. Professor da Universidade Federal de Alfenas (Unifal-MG) no Núcleo de Engenharia de Minas desde 2014 e ex-docente da PUC-SP (2006–2014) nas áreas de Métodos Quantitativos, Ciências Atuariais e Ciências Exatas. Atua em Geotecnia, Sustentabilidade, Meio Ambiente e modelagem estatística.',
      highlights: ['Doutor · Poli-USP', 'Direito Ambiental · PUC-SP', 'Docente · Unifal-MG'],
      imageKey: 'person3',
    },
  ] satisfies readonly MonkMember[],
} as const

export const BUDDHISM_CONTENT = {
  id: 'buddhism',
  chapter: '04 / 06',
  badge: 'Filosofia e prática',
  title: 'A quietude como',
  titleItalic: 'clareza',
  caption:
    'Conheça os fundamentos do Budismo Zen e experimente um instante de respiração consciente.',
  description:
    'A filosofia budista é guiada pelos ensinamentos de Buda, que conduzem o ser humano à lucidez e à serenidade por meio da meditação, da observação da mente e da atenção plena às ações cotidianas. Mais do que um dogma, o Zen é uma prática direta — enraizada na razão, na presença e na experiência imediata de cada instante.',
  principles: [
    {
      kanji: '坐禅',
      term: 'Zazen',
      meaning: 'Meditação sentada: postura estável, respiração natural e mente desperta.',
    },
    {
      kanji: '経行',
      term: 'Kinhin',
      meaning: 'Caminhada meditativa consciente, integrando presença, passo e respiração.',
    },
    {
      kanji: '見禅',
      term: 'Mizen',
      meaning: 'Contemplação do instante presente em sintonia com a natureza e a arte.',
    },
    {
      kanji: '間',
      term: 'Ma',
      meaning: 'O intervalo silencioso entre os pensamentos onde a clareza se revela.',
    },
  ],
} as const

export const RETREATS_CONTENT = {
  id: 'retiros',
  badge: 'Imersão na Mata Atlântica',
  title: 'Retiros de um dia,',
  titleItalic: 'presença inteira',
  caption:
    'Experiências guiadas pelos monges do Enkoji para iniciantes e praticantes que buscam desacelerar, reduzir o estresse e reconectar corpo e mente em meio à mata preservada.',
  primaryCtaLabel: 'Ver datas e pré-reserva',
  primaryCtaHref: EXTERNAL_LINKS.retreat,
  pillars: [
    {
      id: 'zazen-kinhin',
      tag: 'Tradição Zen',
      title: 'Zazen & Kinhin',
      description:
        'Prática guiada de meditação sentada intercalada com caminhada consciente pelos jardins do templo.',
    },
    {
      id: 'mindfulness',
      tag: 'Corpo & Mente',
      title: 'Yoga, Tai Chi & Mindfulness',
      description:
        'Técnicas aplicáveis ao cotidiano para clareza mental, equilíbrio emocional e redução da ansiedade.',
    },
    {
      id: 'musicoterapia',
      tag: 'Escuta Profunda',
      title: 'Sinos Tibetanos & Taiko',
      description:
        'Vivências sonoras com instrumentos ancestrais e musicoterapia integrativa conduzidas no Hondō.',
    },
    {
      id: 'natureza',
      tag: 'Banho de Floresta',
      title: 'Mata Atlântica & Silêncio',
      description:
        'Pausas contemplativas ao ar livre no clima serrano de Itapecerica da Serra, longe do ruído urbano.',
    },
  ],
} as const

export const CONTRIBUTION_CONTENT = {
  eyebrow: 'Apoio à Sangha · Dana',
  title: 'Sustente a quietude do',
  titleItalic: 'Templo Enkoji',
  description:
    'O Enkoji é um espaço vivo mantido com dedicação pela comunidade. Cada contribuição apoia diretamente a preservação da Mata Atlântica, o cuidado com a arquitetura tradicional e a continuidade das práticas abertas.',
  purposes: [
    'Manutenção do salão principal (Hondō), jardins e trilhas na Mata Atlântica',
    'Acolhimento nas práticas abertas, Zazen e Caminhada Zen gratuita',
    'Preservação dos ensinamentos e materiais para novos praticantes',
  ],
  officialCtaLabel: 'Acessar página oficial de contribuição',
  officialCtaHref: EXTERNAL_LINKS.socialMedia.shop,
  whatsappCtaLabel: 'Falar com a secretaria no WhatsApp',
  whatsappCtaHref: EXTERNAL_LINKS.socialMedia.whatsapp,
} as const

export type GalleryImageKey =
  | 'templeTwilight'
  | 'sakuraFachada'
  | 'buddhaBronze'
  | 'sakuraTunnel'
  | 'templeFront'
  | 'retiroGrupo'
  | 'japaoToshoji'
  | 'diversidade'
  | 'altarCeremony'

export interface GalleryPlate {
  id: string
  imageKey: GalleryImageKey
  title: string
  subtitle: string
  credit?: string
  alt: string
}

export const GALLERY_PLATES: readonly GalleryPlate[] = [
  {
    id: 'sakura-fachada',
    imageKey: 'sakuraFachada',
    title: 'Temporada de Sakura',
    subtitle:
      'A efemeridade da florada das cerejeiras (fim de julho a agosto) emoldurando a fachada e as lanternas de pedra do Enkoji.',
    credit: 'Foto: @marklopesfotos · via @turismoitapecerica',
    alt: 'Fachada do Templo Enkoji emoldurada por cerejeiras rosas em flor e lanternas de pedra',
  },
  {
    id: 'buddha-bronze',
    imageKey: 'buddhaBronze',
    title: 'Vitarka Mudrā',
    subtitle: 'Escultura de Buda em gesto de ensino e transmissão serena nos jardins.',
    alt: 'Estátua de Buda sentado em bronze sobre pedestal de lótus no Templo Enkoji',
  },
  {
    id: 'japao-toshoji',
    imageKey: 'japaoToshoji',
    title: 'Linhagem Sōtō Zen · Japão',
    subtitle:
      'Encerramento do ciclo de treinamento monástico de Ango do Monge Kōhō no Templo Tōshōji, trazendo a prática viva do Japão ao Enkoji.',
    credit: 'Acervo @temploenkoji · Templo Tōshōji (Japão)',
    alt: 'Monges em mantos tradicionais Sōtō Zen reunidos nas escadas de pedra do Templo Tōshōji no Japão',
  },
  {
    id: 'diversidade',
    imageKey: 'diversidade',
    title: 'Acolhimento e Igualdade',
    subtitle:
      'A representação de Buda transcende cor, gênero e idade — registro celebrando a diversidade e a consciência humana no templo.',
    credit: 'Foto: @hebertsantos_retrato',
    alt: 'Monge sorrindo ao ar livre ao lado de visitantes vestindo trajes e turbantes de referência africana nos jardins do Templo Enkoji',
  },
  {
    id: 'retiro-grupo',
    imageKey: 'retiroGrupo',
    title: 'Retiro de Um Dia',
    subtitle:
      'Conversa e orientação do Monge Kōhō no gramado junto ao lago e à Mata Atlântica durante uma imersão contemplativa.',
    credit: 'Acervo @temploenkoji',
    alt: 'Monge conduzindo conversa ao ar livre com grupo de participantes diante do lago e da mata no Templo Enkoji',
  },
  {
    id: 'temple-front',
    imageKey: 'templeFront',
    title: 'Portal e Kannon',
    subtitle: 'Entrada principal com pilares laqueados, lanternas tōrō e estátua de Kannon.',
    alt: 'Vista frontal simétrica do Templo Enkoji com degraus vermelhos, gramado e estátua de Kannon à direita',
  },
  {
    id: 'temple-twilight',
    imageKey: 'templeTwilight',
    title: 'Arquitetura na Serra',
    subtitle: 'Telhado tradicional emoldurado pela Mata Atlântica ao entardecer.',
    alt: 'Fachada do Templo Enkoji com lanternas de pedra e vegetação da Mata Atlântica ao fundo',
  },
  {
    id: 'altar-ceremony',
    imageKey: 'altarCeremony',
    title: 'Cerimônia no Hondō',
    subtitle: 'Momento de reverência diante do altar principal iluminado por velas.',
    alt: 'Cerimônia budista no salão principal do Templo Enkoji diante do altar iluminado por velas',
  },
  {
    id: 'sakura-tunnel',
    imageKey: 'sakuraTunnel',
    title: 'Alameda das Cerejeiras',
    subtitle: 'Caminho sob arco de cerejeiras rosas em flor nos jardins do templo.',
    alt: 'Caminho sob arco de cerejeiras rosas em flor nos jardins do Templo Enkoji',
  },
] as const

export const COMMUNITY_CONTENT = {
  galleryId: 'gallery',
  galleryChapter: '05 / 06',
  galleryBadge: 'Arquivo fotográfico',
  galleryTitle: 'Luz, pedra e',
  galleryTitleItalic: 'florescimento',
  galleryCaption:
    'Registros reais da arquitetura, das estações, dos retiros e da sangha no Templo Enkoji. Clique em qualquer imagem para ampliar.',
  experienceId: 'experience',
  experienceChapter: '06 / 06',
  badge: 'Comunidade e localização',
  title: 'Conte a sua',
  titleItalic: 'experiência',
  caption:
    'Compartilhe suas vivências no Templo Enkoji, acompanhe a sangha nas redes oficiais ou trace sua rota até a serra.',
  reviewCtaLabel: 'Deixe seu depoimento',
  reviewCtaHref: EXTERNAL_LINKS.socialMedia.mapsReview,
  reviewAnalyticsKey: 'socialMedia.maps',
  contributeCtaLabel: 'Contribuir com o templo',
  contributeCtaHref: EXTERNAL_LINKS.socialMedia.shop,
  contributeAnalyticsKey: 'socialMedia.shop',
} as const
