/**
 * Os ebooks do Instituto, em um lugar só.
 *
 * A Home, a página de cada ebook, a tabela de rotas e o sitemap leem
 * daqui. Preço, checkout e descrição escritos uma vez só: quando um
 * deles mudar, muda em todos os lugares ao mesmo tempo.
 *
 * Os checkouts são da Hotmart, já limpos dos parâmetros de rastreio
 * que vêm colados quando o link é copiado da página do produto. O
 * `off` é o código da oferta e precisa ficar. O `sck` marca que a
 * venda veio do site, para o Bruno enxergar a origem no relatório
 * da Hotmart.
 */

export interface Ebook {
  slug: string;
  titulo: string;
  subtitulo: string;
  /** A chamada curta, usada no topo da página e como descrição no Google. */
  chamada: string;
  /** A descrição completa, um item por parágrafo. */
  descricao: string[];
  /** O que a pessoa vai encontrar dentro do ebook. */
  conteudo: string[];
  paraQuem: string[];
  /** O que ela recebe ao comprar. */
  recebe: string[];
  preco: string;
  img: string;
  checkout: string;
}

export const ebooks: Ebook[] = [
  {
    slug: 'o-despertar-da-mente',
    titulo: 'O Despertar da Mente',
    subtitulo: 'Introdução à reprogramação mental',
    chamada:
      'Você sabe o que precisa fazer, mas continua voltando aos mesmos hábitos? Neste ebook prático de 52 páginas, entenda como o subconsciente, as crenças e a neuroplasticidade influenciam suas escolhas e aprenda um plano simples de 30 dias, com exercícios diários e o Protocolo P.A.R.E., para interromper padrões automáticos e construir novas respostas com mais clareza, calma e consistência.',
    descricao: [
      'Você já prometeu para si mesmo que, a partir de segunda-feira, tudo seria diferente?',
      'Talvez você tenha decidido parar de procrastinar, manter a calma diante das críticas, abandonar um hábito que drena sua energia ou finalmente tirar um projeto do papel. Nos primeiros dias, a motivação estava presente. Mas, quando o cansaço, um imprevisto ou uma frustração apareceram, você se pegou agindo exatamente como antes.',
      'Se isso acontece com você, o problema pode não ser falta de força de vontade.',
      'Em O Despertar da Mente, você vai entender por que a mente consciente pode querer mudar, enquanto padrões automáticos formados ao longo da vida continuam conduzindo suas reações. Com linguagem simples, exemplos do cotidiano e exercícios práticos, o ebook mostra como crenças, hábitos e emoções são registrados pelo cérebro e como novas rotas mentais podem ser construídas com repetição, consciência e pequenas ações diárias.',
      'Esta é a edição expandida do Volume 01 da série Guias Práticos de Neurociência Comportamental, do Instituto Bruno Sena de Desenvolvimento Humano. São 52 páginas para ler, refletir e aplicar no seu ritmo, sem promessas milagrosas e sem positividade tóxica.',
      'Você não precisa apagar o passado nem travar uma guerra contra si mesmo para mudar. Precisa compreender os programas que hoje conduzem suas respostas e ensinar, passo a passo, novas rotas ao seu sistema nervoso.',
    ],
    conteudo: [
      'Por que apenas força de vontade não basta para mudar um hábito',
      'Como funcionam a mente consciente, o subconsciente e o piloto automático',
      'O papel do Sistema de Ativação Reticular na forma como você enxerga oportunidades e problemas',
      'O que é neuroplasticidade e por que o cérebro pode aprender novos padrões em qualquer idade',
      'Como crenças limitantes são formadas por repetição e por experiências emocionalmente marcantes',
      'Como funciona o ciclo dos hábitos: gatilho, rotina e recompensa',
      'Como reconhecer o viés de confirmação e outros roteiros invisíveis que influenciam suas decisões',
      'Técnicas de metacognição, quebra de estado e reestruturação cognitiva realista',
      'O Protocolo P.A.R.E., uma sequência prática de aproximadamente 45 segundos para interromper reações automáticas',
      'Como usar imagens, emoções e ensaio mental para instalar novas programações mentais',
      'A construção da sua Nova Matriz Mental',
      'Uma rotina simples de apenas 10 minutos por dia',
      'Um plano de ação progressivo de 30 dias',
      'Diário guiado dos primeiros 7 dias',
      'Quadro de consistência para acompanhar suas 4 semanas',
      'Glossário descomplicado com os principais termos da neurociência comportamental',
    ],
    paraQuem: [
      'Sabe o que precisa fazer, mas procrastina ou volta aos mesmos padrões',
      'Quer desenvolver hábitos mais consistentes sem depender apenas de motivação',
      'Percebe que reage no impulso e depois se arrepende da própria reação',
      'Deseja compreender melhor suas crenças, emoções e comportamentos',
      'Busca uma introdução clara e prática à neurociência comportamental e à reprogramação mental',
      'Prefere passos pequenos, realistas e aplicáveis à rotina',
    ],
    recebe: [
      'Ebook digital, com acesso pela Hotmart',
      'Edição expandida com 52 páginas',
      'Exercícios de reflexão e aplicação ao longo dos capítulos',
      'Protocolo P.A.R.E. para situações de estresse, bloqueio e autossabotagem',
      'Exercício de construção da Nova Matriz Mental',
      'Plano de ação de 30 dias',
      'Diário dos primeiros 7 dias',
      'Quadro de consistência de 4 semanas',
      'Glossário descomplicado da mente',
    ],
    preco: 'R$ 27',
    img: '/mockuppnl.webp',
    checkout: 'https://pay.hotmart.com/W109312076W?off=1jqzv01t&sck=site-ibsdh',
  },
  {
    slug: 'hipnose-no-dia-a-dia',
    titulo: 'Hipnose no Dia a Dia',
    subtitulo: 'Técnicas que você pode usar hoje',
    chamada:
      'Um ebook prático de 52 páginas para entender a auto-hipnose sem mistério e aprender cinco técnicas curtas para acalmar o corpo, descansar a mente, resgatar a confiança, melhorar o foco e se preparar para dormir, com roteiros prontos e um plano de 30 dias.',
    descricao: [
      'Você já ficou tão concentrado em um filme, em uma música ou em uma conversa que nem percebeu o tempo passar?',
      'Isso acontece porque a nossa mente entra naturalmente em estados de foco e relaxamento ao longo do dia. É a partir dessa capacidade que a auto-hipnose funciona.',
      'Em Hipnose no Dia a Dia, eu explico esse assunto de um jeito simples, sem mistério e sem promessas exageradas. Você vai entender o que é a hipnose de verdade, por que ninguém perde o controle durante a prática e como usar esse estado de atenção focada a seu favor.',
      'A ideia não é depender de uma sessão longa todos os dias. Você vai aprender práticas curtas, que podem ser usadas em poucos minutos e encaixadas na sua rotina real.',
      'Se você quer entender melhor a sua mente, lidar com a tensão do dia a dia com mais calma, melhorar o foco e criar uma rotina de descanso mais tranquila, este ebook foi feito para você.',
    ],
    conteudo: [
      'Respiração 4-7-8, para ajudar a acalmar o corpo em momentos de tensão',
      'Santuário Mental, para descansar a mente quando o dia estiver pesado',
      'Ancoragem Cinestésica, para resgatar confiança antes de uma prova, reunião ou conversa importante',
      'Foco Túnel, para se concentrar melhor nos estudos e no trabalho',
      'Desligamento Noturno, para desacelerar a mente e se preparar para dormir',
      'Roteiros prontos e frases para usar durante as práticas',
      'Orientações para gravar os seus próprios áudios',
      'Diário de 7 dias e plano de prática de 30 dias',
      'Guia rápido das técnicas e glossário em linguagem simples',
    ],
    paraQuem: [
      'Sente a mente acelerada e tem dificuldade para desacelerar',
      'Quer uma forma simples de lidar com a tensão do dia a dia',
      'Precisa de mais foco nos estudos ou no trabalho',
      'Quer resgatar a confiança antes de momentos importantes',
      'Tem dificuldade para desligar a mente na hora de dormir',
      'Tem curiosidade sobre hipnose, mas quer entender sem mistério',
    ],
    recebe: [
      'Ebook digital, com acesso pela Hotmart',
      'Edição expandida com 52 páginas',
      'Cinco técnicas práticas de auto-hipnose',
      'Roteiros prontos para cada prática',
      'Orientações para gravar os seus próprios áudios',
      'Diário de 7 dias',
      'Plano de prática de 30 dias',
      'Guia rápido das técnicas e glossário',
    ],
    preco: 'R$ 27',
    img: '/mockuphip.webp',
    checkout: 'https://pay.hotmart.com/E109313081G?off=qk707b3y&sck=site-ibsdh',
  },
];

/** O combo com os dois ebooks, oferecido na Home e no fim de cada página. */
export const comboEbooks = {
  titulo: 'Combo Mente em Equilíbrio',
  preco: 'R$ 37',
  economia: 'R$ 17',
  checkout: 'https://pay.hotmart.com/F109313320W?off=wgwnyxbb&sck=site-ibsdh',
} as const;

export function ebookPorSlug(slug: string | undefined): Ebook | undefined {
  return ebooks.find((ebook) => ebook.slug === slug);
}
