export interface TempleReview {
  id: string
  author: string
  initial: string
  rating: number
  text: string
  source: 'Google' | 'TripAdvisor'
  relativeTime: string
  tone: 'moss' | 'earth'
}

export const DEFAULT_RATING_SUMMARY = {
  rating: 4.8,
  reviewCount: 320,
} as const

export const CURATED_REVIEWS: readonly TempleReview[] = [
  {
    id: 'rev-1',
    author: 'Camila Ferreira',
    initial: 'C',
    rating: 5,
    text: 'Um silêncio que realmente acolhe. Saí do retiro de um dia com a mente leve, rodeada pelo som dos pássaros e da Mata Atlântica.',
    source: 'Google',
    relativeTime: 'Visitante',
    tone: 'moss',
  },
  {
    id: 'rev-2',
    author: 'Rafael Almeida',
    initial: 'R',
    rating: 5,
    text: 'Arquitetura tradicional lindíssima em Itapecerica da Serra. Fomos recebidos com muita gentileza pelos monges durante a visita.',
    source: 'Google',
    relativeTime: 'Visitante',
    tone: 'earth',
  },
  {
    id: 'rev-3',
    author: 'Mariana Sato',
    initial: 'M',
    rating: 5,
    text: 'A prática de Zazen e a caminhada Kinhin no jardim renovam qualquer semana corrida. Parece que estamos a horas de São Paulo.',
    source: 'Google',
    relativeTime: 'Praticante',
    tone: 'moss',
  },
  {
    id: 'rev-4',
    author: 'Lucas Henrique',
    initial: 'L',
    rating: 5,
    text: 'Lugar mágico, cuidado nos mínimos detalhes. As lanternas de pedra, o jardim e a energia de paz tornam a experiência inesquecível.',
    source: 'TripAdvisor',
    relativeTime: 'Visitante',
    tone: 'earth',
  },
  {
    id: 'rev-5',
    author: 'Beatriz Nogueira',
    initial: 'B',
    rating: 5,
    text: 'Nunca tinha meditado antes e fui super bem orientada no retiro para iniciantes. A vivência com os sinos tibetanos foi emocionante.',
    source: 'Google',
    relativeTime: 'Retiro de 1 dia',
    tone: 'moss',
  },
  {
    id: 'rev-6',
    author: 'Thiago Mendes',
    initial: 'T',
    rating: 5,
    text: 'Refúgio de serenidade no Vale dos Templos. Vale muito separar uma manhã inteira para caminhar sem pressa e apenas respirar.',
    source: 'Google',
    relativeTime: 'Visitante',
    tone: 'earth',
  },
  {
    id: 'rev-7',
    author: 'Fernanda Costa',
    initial: 'F',
    rating: 5,
    text: 'Visitei na época das cerejeiras e fiquei sem palavras. Um pedaço do Japão preservado no meio da natureza paulista.',
    source: 'TripAdvisor',
    relativeTime: 'Visitante',
    tone: 'moss',
  },
  {
    id: 'rev-8',
    author: 'Gustavo Oliveira',
    initial: 'G',
    rating: 5,
    text: 'Atendimento humano, acolhedor e sem pressa. Os ensinamentos compartilhados pelo Monge Marcos fazem total sentido para o dia a dia.',
    source: 'Google',
    relativeTime: 'Retiro de 1 dia',
    tone: 'earth',
  },
  {
    id: 'rev-9',
    author: 'Juliana Ribeiro',
    initial: 'J',
    rating: 5,
    text: 'A paz que o Enkoji transmite é difícil de colocar em palavras. É um lugar onde o tempo desacelera assim que você cruza o portal.',
    source: 'Google',
    relativeTime: 'Visitante',
    tone: 'moss',
  },
  {
    id: 'rev-10',
    author: 'Eduardo Tanaka',
    initial: 'E',
    rating: 5,
    text: 'Espaço preservado com profundo respeito à tradição Zen. Recomendo muito a quem busca reconexão real longe do ruído urbano.',
    source: 'Google',
    relativeTime: 'Visitante',
    tone: 'earth',
  },
  {
    id: 'rev-11',
    author: 'Patrícia Lima',
    initial: 'P',
    rating: 5,
    text: 'Experiência transformadora! A combinação de meditação, natureza nativa e musicoterapia me trouxe uma clareza que eu não sentia há anos.',
    source: 'Google',
    relativeTime: 'Retiro de 1 dia',
    tone: 'moss',
  },
  {
    id: 'rev-12',
    author: 'André Carvalho',
    initial: 'A',
    rating: 5,
    text: 'Fácil acesso saindo de São Paulo e uma atmosfera completamente diferente. Já levei amigos e familiares e todos se encantam.',
    source: 'TripAdvisor',
    relativeTime: 'Visitante',
    tone: 'earth',
  },
] as const
