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
    'Respostas diretas para as dúvidas mais comuns de quem visita o Templo Enkoji ou participa de um retiro pela primeira vez.',
  items: [
    {
      id: 'agendamento',
      question: 'Preciso agendar para visitar o Templo Enkoji?',
      answer:
        'Para a visitação contemplativa nos horários regulares, não é obrigatório agendamento prévio — porém recomendamos sempre confirmar a programação da semana pelo Instagram (@temploenkoji) ou WhatsApp antes de sair, pois em dias de retiros fechados ou cerimônias internas o acesso pode ser alterado. Já para os Retiros de 1 Dia e vivências guiadas, a pré-reserva é necessária.',
    },
    {
      id: 'contribuicao',
      question: 'A entrada é gratuita ou há algum valor de contribuição?',
      answer:
        'A visitação contemplativa é aberta ao público e o templo se mantém por meio de contribuições espontâneas da comunidade, além dos retiros e eventos programados. Cada apoio ajuda diretamente na preservação da Mata Atlântica, na manutenção da arquitetura tradicional e na continuidade das atividades abertas.',
    },
    {
      id: 'kinkakuji',
      question: 'O Templo Enkoji é o mesmo que o Kinkaku-ji do Brasil?',
      answer:
        'Não. Embora o Templo Enkoji esteja localizado no Vale dos Templos, bem ao lado do Kinkaku-ji do Brasil (Pavilhão Dourado), ambos possuem entradas, horários e administrações totalmente independentes. É possível conhecer os dois no mesmo passeio por Itapecerica da Serra.',
    },
    {
      id: 'iniciantes',
      question: 'Nunca meditei antes — posso participar do Zazen ou de um retiro?',
      answer:
        'Sim, totalmente. Nossos Retiros de 1 Dia e sessões abertas são preparados para acolher tanto iniciantes quanto praticantes experientes, com orientação passo a passo sobre postura, respiração, caminhada meditativa (Kinhin) e práticas integrativas.',
    },
    {
      id: 'roupas',
      question: 'Qual roupa devo usar e quais etiquetas devo observar?',
      answer:
        'Dê preferência a roupas confortáveis, discretas e adequadas ao clima ameno da serra (vale levar um agasalho leve e meias, pois retiramos os calçados ao entrar no salão principal). Mantenha o celular no modo silencioso e preserve a quietude nos jardins e no Hondō.',
    },
    {
      id: 'estacionamento',
      question: 'Como chegar e há estacionamento próximo?',
      answer:
        'O templo fica na Rua Izequias Hengles, 1 (altura do nº 220 da Rua Camarão — Chácara das Palmeiras, Itapecerica da Serra, SP), a cerca de 45 minutos da capital paulista. Recomendamos seguir diretamente pelo botão "Como chegar" (Google Maps ou Waze) para a rota exata até o portão.',
    },
    {
      id: 'fotos-familia',
      question: 'Posso fotografar os jardins ou levar crianças?',
      answer:
        'Fotografias respeitosas nos jardins externos são bem-vindas, desde que sem flash no interior do templo e sem interromper praticantes em meditação. Famílias e crianças são bem-vindas na visitação contemplativa, respeitando o clima de serenidade do espaço.',
    },
  ] satisfies readonly FaqItem[],
} as const
