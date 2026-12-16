export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const FAQ_CONTENT = {
  id: 'faq',
  badge: 'Guia da primeira visita',
  title: 'Antes de cruzar',
  titleItalic: 'o portal',
  caption:
    'Respostas diretas para as dúvidas mais comuns de quem participa do Zazen, da Caminhada Zen ou de um retiro pela primeira vez.',
  items: [
    {
      id: 'agendamento',
      question: 'O Templo Enkoji funciona com visitação livre ou por práticas?',
      answer:
        'Atualmente o templo opera com horário restrito voltado às práticas regulares — como o Zazen aos domingos (10h às 12h), a Caminhada Zen no 1º sábado do mês (saída às 8h) e a Cerimônia aos Antepassados no 2º domingo. Para visitas em grupo é necessário agendamento prévio, e recomendamos sempre confirmar a programação da semana no Instagram (@temploenkoji) ou nos grupos oficiais de WhatsApp.',
    },
    {
      id: 'caminhada',
      question: 'Como funciona a Caminhada Zen? Precisa pagar ou se inscrever?',
      answer:
        'A Caminhada Zen é gratuita e aberta a todos, independente de idade ou experiência. Acontece mensalmente no 1º sábado do mês, com concentração às 7h30 em frente à Caixa d’água no centro de Itapecerica da Serra e saída pontual às 8h — são cerca de 5 km (~58 min) até o Templo Enkoji, finalizando com boas-vindas e meditação guiada. Você pode acompanhar confirmações no grupo de WhatsApp da Caminhada Zen ou na nossa página /caminhadas.',
    },
    {
      id: 'contribuicao',
      question: 'A entrada nas práticas abertas é gratuita ou há contribuição?',
      answer:
        'As práticas abertas da comunidade (como a Caminhada Zen e os encontros de Zazen) são acolhidas com espírito de abertura, e o templo se mantém por meio de contribuições espontâneas (Dana), retiros programados e eventos culturais. Cada apoio ajuda diretamente na preservação da Mata Atlântica e na manutenção do espaço.',
    },
    {
      id: 'kinkakuji',
      question: 'O Templo Enkoji é o mesmo que o Kinkaku-ji do Brasil?',
      answer:
        'Não. Embora o Templo Enkoji esteja localizado no Vale dos Templos, ao lado do Kinkaku-ji do Brasil (Pavilhão Dourado), ambos possuem entradas, programações e administrações totalmente independentes — com forte vínculo histórico por meio do fundador Rev. Tensho Ohata.',
    },
    {
      id: 'iniciantes',
      question: 'Nunca meditei antes — posso participar do Zazen ou de um retiro?',
      answer:
        'Sim, totalmente. Tanto o Zazen aos domingos quanto os Retiros de 1 Dia são preparados para acolher iniciantes e praticantes experientes, com orientação passo a passo sobre postura, respiração, caminhada consciente (Kinhin), Yoga, Tai Chi e musicoterapia.',
    },
    {
      id: 'roupas',
      question: 'Qual roupa devo usar e quais etiquetas devo observar?',
      answer:
        'Dê preferência a roupas confortáveis, discretas e adequadas ao clima ameno da serra (vale levar agasalho leve e meias, pois retiramos os calçados ao entrar no salão principal). Mantenha o celular no modo silencioso e preserve a quietude nos jardins e no Hondō.',
    },
    {
      id: 'endereco',
      question: 'Qual é o endereço exato e como chegar?',
      answer:
        'O templo fica na Rua Izequias Hengles, 485 — Chácara das Palmeiras, Itapecerica da Serra - SP (CEP 06872-415), a cerca de 45 minutos da capital paulista, integrando o Guia de Religiões Orientais de São Paulo com certificação CADASTUR. Utilize o botão "Como chegar" (Google Maps ou Waze) para a rota exata até o portão.',
    },
  ] satisfies readonly FaqItem[],
} as const
