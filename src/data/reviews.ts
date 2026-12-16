export interface VisitorPhoto {
  src: string
  alt: string
}

export interface TempleReview {
  id: string
  author: string
  initial: string
  rating: number
  text: string
  context: string
  source: 'Google' | 'TripAdvisor'
  relativeTime: string
  tone: 'moss' | 'earth'
  /**
   * Quantidade real de fotos enviadas pelo visitante na avaliação original do Google Maps.
   */
  photoCount?: number
  /**
   * Fotos reais tiradas pelo próprio visitante (quando disponíveis em /public/visitor-reviews/).
   * Nunca reutiliza fotos da galeria autoral do templo.
   */
  visitorPhotos?: readonly VisitorPhoto[]
}

export const DEFAULT_RATING_SUMMARY = {
  rating: 4.7,
  reviewCount: 119,
  tripadvisorRating: 4.5,
  tripadvisorCount: 4,
} as const

export const CURATED_REVIEWS: readonly TempleReview[] = [
  {
    id: 'rev-1',
    author: 'Mari M Ol',
    initial: 'M',
    rating: 5,
    text: 'Passei o domingo em um retiro preparado especialmente para nosso clube do livro, pelo Monge Marcos. Fomos recebidas com muito carinho e dedicação. Que energia boa e transformadora.',
    context: 'Retiro do Clube do Livro',
    source: 'Google',
    relativeTime: 'Avaliação verificada',
    tone: 'moss',
    photoCount: 9,
  },
  {
    id: 'rev-2',
    author: 'Rosangela',
    initial: 'R',
    rating: 5,
    text: 'Que lugar incrível. O templo, o jardim zen e seus arredores são lindos — cada detalhe convida a desacelerar e respirar em paz.',
    context: 'Visita ao Jardim Zen',
    source: 'Google',
    relativeTime: 'Avaliação recente',
    tone: 'earth',
    photoCount: 48,
  },
  {
    id: 'rev-3',
    author: 'Daniele Almeida',
    initial: 'D',
    rating: 5,
    text: 'Realizamos um retiro de meditação, onde tivemos ensinamentos sobre o budismo e a meditação zazen. O Monge Marcos e todos do templo nos receberam com muito carinho.',
    context: 'Retiro de Zazen',
    source: 'Google',
    relativeTime: 'Avaliação recente',
    tone: 'moss',
    photoCount: 5,
  },
  {
    id: 'rev-4',
    author: 'Bê Mis',
    initial: 'B',
    rating: 5,
    text: 'Local incrível, muito bem cuidado, limpo, organizado e com uma energia maravilhosa. Na época das cerejeiras em agosto a paisagem fica ainda mais inesquecível.',
    context: 'Temporada de Sakura',
    source: 'Google',
    relativeTime: 'Avaliação recente',
    tone: 'earth',
    photoCount: 4,
  },
  {
    id: 'rev-5',
    author: 'Fabinho',
    initial: 'F',
    rating: 5,
    text: 'É uma experiência incrível: você se transporta para outro lugar, parece que você está no Japão. Silêncio, arquitetura e natureza em plena harmonia.',
    context: 'Visita contemplativa',
    source: 'Google',
    relativeTime: 'Avaliação verificada',
    tone: 'moss',
    photoCount: 6,
  },
  {
    id: 'rev-6',
    author: 'Ana Paula',
    initial: 'A',
    rating: 5,
    text: 'Lugar lindo, silencioso e muito bem cuidado, recomendo a visita. Ideal para um retiro de silêncio e reconexão longe da correria da cidade.',
    context: 'Retiro de Silêncio',
    source: 'Google',
    relativeTime: 'Avaliação recente',
    tone: 'earth',
    photoCount: 8,
  },
  {
    id: 'rev-7',
    author: 'dammi',
    initial: 'D',
    rating: 5,
    text: 'O lugar é lindo e fui recepcionada com muito carinho por todos. Participar do retiro de fotografia na época das cerejeiras foi uma memória para guardar.',
    context: 'Retiro Fotografia Sakura',
    source: 'Google',
    relativeTime: 'Avaliação verificada',
    tone: 'moss',
    photoCount: 7,
  },
  {
    id: 'rev-8',
    author: 'Natalia Almeida',
    initial: 'N',
    rating: 5,
    text: 'Lugar encantador, ótimo para caminhar, meditar e relaxar. A Mata Atlântica ao redor traz uma serenidade imediata.',
    context: 'Caminhada & Meditação',
    source: 'Google',
    relativeTime: 'Avaliação recente',
    tone: 'earth',
    photoCount: 5,
  },
  {
    id: 'rev-9',
    author: 'Analuisa',
    initial: 'A',
    rating: 5,
    text: 'Visita maravilhosa! Lugar de muita paz, natureza preservada e acolhimento genuíno em Itapecerica da Serra.',
    context: 'Visita ao Templo',
    source: 'Google',
    relativeTime: 'Avaliação recente',
    tone: 'moss',
    photoCount: 5,
  },
  {
    id: 'rev-10',
    author: 'Bárbara Fernandes',
    initial: 'B',
    rating: 5,
    text: 'Adorei ter ido nesta edição da Caminhada Zen! Parabéns pelo trabalho, pelo cuidado com o grupo e pela dedicação de todos.',
    context: 'Caminhada Zen',
    source: 'Google',
    relativeTime: 'Participante',
    tone: 'earth',
  },
  {
    id: 'rev-11',
    author: 'Bob Júnior',
    initial: 'B',
    rating: 5,
    text: 'Um verdadeiro espaço de contemplação em meio à Mata Atlântica, onde os sutras e a prática de Zazen nos devolvem ao momento presente.',
    context: 'Zazen & Sutras',
    source: 'Google',
    relativeTime: 'Praticante',
    tone: 'moss',
  },
  {
    id: 'rev-12',
    author: 'Demostenes Araujo',
    initial: 'D',
    rating: 5,
    text: 'Arquitetura tradicional japonesa rodeada pela serra e um clima de respeito profundo. Um dos cantos mais serenos da região metropolitana de São Paulo.',
    context: 'Vale dos Templos',
    source: 'TripAdvisor',
    relativeTime: 'Avaliação verificada',
    tone: 'earth',
  },
] as const
