export type SEOPageConfig = {
  slug: string
  title: string
  description: string
  h1: string
  subtitle: string
  heroImage?: string
  problems: {
    title: string
    items: string[]
  }
  solutions: {
    title: string
    items: string[]
  }
  steps: string[]
  faq: Array<{
    question: string
    answer: string
  }>
  finalCta: {
    text: string
    button: string
  }
}

export const seoPages: Record<string, SEOPageConfig> = {
  "sistema-para-atelie-de-costura": {
    slug: "sistema-para-atelie-de-costura",
    title: "Sistema para Ateliê de Costura | Pedidos, Clientes e Financeiro | Ateliê Pro",
    description:
      "Organize os pedidos, provas, medidas e pagamentos do seu ateliê de costura em um só lugar. Funciona no celular e no computador. Teste grátis por 7 dias.",
    h1: "Sistema para ateliê de costura: pedidos, provas e dinheiro organizados",
    subtitle:
      "Pare de procurar pedido no caderno e no WhatsApp. No Ateliê Pro você sabe o que entra, o que está pronto e quem ainda falta pagar.",
    problems: {
      title: "Você se identifica?",
      items: [
        "Pedido perdido no caderno. A cliente chega pra buscar e você não acha a anotação nem lembra o que combinou.",
        "Prazo estourado. Prova, ajuste e entrega se acumulam, e você só percebe quando a cliente cobra.",
        "Dinheiro que some. Sinal, restante e Pix misturados. No fim do mês você não sabe quanto entrou.",
      ],
    },
    solutions: {
      title: "Como o Ateliê Pro resolve",
      items: [
        "Pedidos com número e status. Cada peça tem código, prazo e etapa atual (recebido, em produção, prova, pronto, entregue).",
        "Cadastro de clientes com medidas. Medidas salvas por cliente, sem perder papel.",
        "Agenda de provas e entregas. Veja o que vence hoje e na semana.",
        "Orçamento pelo WhatsApp. Monte o orçamento e envie em 1 clique.",
        "Sinal e saldo controlados. Registre o que foi pago e veja quem ainda deve.",
        "Tabela de serviços. Cadastre barra, zíper, ajuste de cintura etc. com seus preços e use no pedido.",
      ],
    },
    steps: [
      "Crie sua conta grátis em 1 minuto.",
      "Cadastre seus serviços e preços (ou mande a lista pra gente que deixamos pronto pra você).",
      "Lance o primeiro pedido e acompanhe tudo pelo celular.",
    ],
    faq: [
      {
        question: "Funciona no celular?",
        answer:
          "Sim. O Ateliê Pro é online: funciona no celular, tablet e computador, sem instalar nada.",
      },
      {
        question: "Preciso de cartão pra testar?",
        answer: "Não. São 7 dias grátis, sem cartão.",
      },
      {
        question: "Meus dados ficam seguros?",
        answer: "Ficam na nuvem, com backup diário automático.",
      },
      {
        question: "Serve pra quem trabalha sozinha?",
        answer: "Sim. O plano Básico é pra 1 usuário; se tiver equipe, o Profissional tem até 3.",
      },
      {
        question: "Vocês me ajudam a configurar?",
        answer:
          "Sim. Mande a lista dos seus serviços com os valores e deixamos cadastrado pra você.",
      },
    ],
    finalCta: {
      text: "Seu ateliê organizado ainda esta semana.",
      button: "Testar 7 dias grátis",
    },
  },

  "app-para-costureira": {
    slug: "app-para-costureira",
    title: "App para Costureira | Controle de Pedidos e Pagamentos | Ateliê Pro",
    description:
      "App para costureira anotar pedidos, medidas, prazos e pagamentos no celular. Chega de caderno. Teste grátis por 7 dias, sem cartão.",
    h1: "App para costureira: seus pedidos e pagamentos no celular",
    subtitle:
      "Anote cada conserto, saiba o que entregar hoje e quem ainda falta pagar, tudo no celular, sem caderno.",
    problems: {
      title: "Você se identifica?",
      items: [
        "Caderno cheio e bagunçado. Fica difícil achar o pedido da cliente quando ela liga.",
        "Esqueceu uma entrega. Com muitas peças, algum prazo sempre escapa.",
        "Não sabe quanto ganha. Sem anotar os recebimentos, o mês fecha no escuro.",
      ],
    },
    solutions: {
      title: "Feito pra rotina da costureira",
      items: [
        "Pedido rápido. Cliente, peça, serviço, valor e prazo em poucos toques.",
        "Lista do dia. O que entregar hoje e o que está atrasado.",
        "Medidas da cliente salvas. Na próxima vez, já está tudo lá.",
        "Mensagem pronta no WhatsApp. Avise que a peça está pronta com 1 clique.",
        "Quanto entrou no mês. Veja seus recebimentos sem fazer conta.",
      ],
    },
    steps: [
      "Crie sua conta grátis em 1 minuto.",
      "Cadastre seus serviços e preços (ou mande a lista pra gente que deixamos pronto pra você).",
      "Lance o primeiro pedido e acompanhe tudo pelo celular.",
    ],
    faq: [
      {
        question: "Precisa instalar?",
        answer: "Não. Abre no navegador do celular e você pode salvar na tela inicial como um app.",
      },
      {
        question: "Quanto custa depois do teste?",
        answer: "O plano Básico custa R$ 39 por mês (1 usuário).",
      },
      {
        question: "Sou MEI, preciso emitir nota?",
        answer:
          "Se precisar emitir NF-e/NFC-e, o plano Profissional emite pelo sistema. Se não, o Básico atende.",
      },
      {
        question: "E se eu não souber mexer?",
        answer:
          "A gente ajuda pelo WhatsApp e pode cadastrar seus serviços pra você.",
      },
    ],
    finalCta: {
      text: "Troque o caderno pelo celular hoje.",
      button: "Testar 7 dias grátis",
    },
  },

  "sistema-para-estamparia": {
    slug: "sistema-para-estamparia",
    title: "Sistema para Estamparia | Pedidos, Produção e Artes | Ateliê Pro",
    description:
      "Controle pedidos, artes, etapas de produção e pagamentos da sua estamparia. Orçamento no WhatsApp e emissão de NF-e. Teste grátis por 7 dias.",
    h1: "Sistema para estamparia: do orçamento à entrega, sem perder nenhuma arte",
    subtitle:
      "Pedido, arte aprovada, tamanhos, etapa de produção e pagamento num lugar só. Sua equipe sabe o que fazer sem precisar perguntar.",
    problems: {
      title: "Você se identifica?",
      items: [
        "Arte errada na produção. A versão aprovada estava no WhatsApp de alguém e a peça saiu com a arte antiga.",
        "Ninguém sabe em que etapa está. Cliente pergunta e você precisa ir até a produção conferir.",
        "Grade de tamanhos confusa. Quantidade por tamanho anotada em papel solto.",
      ],
    },
    solutions: {
      title: "Como o Ateliê Pro resolve",
      items: [
        "Arte anexada no pedido. A arte aprovada fica na ficha técnica, que vai pra produção.",
        "Timeline de produção. Etapas personalizáveis (ex.: arte, aprovação, impressão, prensa, acabamento, entrega). Cada mudança fica registrada.",
        "Ficha técnica pra equipe. Gere a ordem de produção com arte, quantidades e observações.",
        "Status pro cliente. Compartilhe o andamento do pedido com o cliente.",
        "Calculadora de preço. Calcule custo, materiais e margem antes de fechar o orçamento.",
        "Financeiro e NF-e. Sinal, saldo, contas a pagar e emissão de NF-e/NFC-e (plano Profissional).",
      ],
    },
    steps: [
      "Crie sua conta grátis em 1 minuto.",
      "Cadastre seus serviços e preços (ou mande a lista pra gente que deixamos pronto pra você).",
      "Lance o primeiro pedido e acompanhe tudo pelo celular.",
    ],
    faq: [
      {
        question: "Dá pra personalizar as etapas de produção?",
        answer: "Sim. Você ajusta a timeline pras etapas da sua estamparia.",
      },
      {
        question: "A equipe pode usar junto?",
        answer:
          "Sim. O plano Profissional tem até 3 usuários e o Plus até 5.",
      },
      {
        question: "Emite nota fiscal?",
        answer: "Sim, NF-e e NFC-e no plano Profissional.",
      },
      {
        question: "Funciona pra DTF, sublimação e serigrafia?",
        answer:
          "Sim. O controle é por pedido e etapa, então serve pra qualquer técnica.",
      },
    ],
    finalCta: {
      text: "Nenhuma arte errada na produção.",
      button: "Testar 7 dias grátis",
    },
  },

  "sistema-para-bordado": {
    slug: "sistema-para-bordado",
    title: "Sistema para Bordado | Pedidos, Matrizes e Preço por Pontos | Ateliê Pro",
    description:
      "Sistema para loja de bordado: pedidos, arte e posição do bordado na ficha técnica, preço por mil pontos e controle de produção. Teste grátis 7 dias.",
    h1: "Sistema para bordado: pedidos, fichas técnicas e preço por pontos",
    subtitle:
      "Calcule o preço pelo número de pontos, mande a ficha certa pra máquina e acompanhe cada pedido até a entrega.",
    problems: {
      title: "Você se identifica?",
      items: [
        "Preço no chute. Fica difícil cobrar certo por bordado sem saber o custo por pontos.",
        "Posição e tamanho errados. O bordado sai no lugar errado porque a informação não chegou na máquina.",
        "Pedidos grandes misturados. Uniformes com vários tamanhos e logos se perdem no meio do caminho.",
      ],
    },
    solutions: {
      title: "Como o Ateliê Pro resolve",
      items: [
        "Calculadora por pontos. Informe os pontos e o preço por mil pontos; o sistema soma materiais e margem.",
        "Ficha técnica com imagem. Arte, posição e observações do bordado na ficha que vai pra produção.",
        "Timeline de produção. Acompanhe cada pedido por etapa.",
        "Catálogo de produtos. Cadastre peças e bordados que você vende sempre.",
        "Clientes e empresas. Histórico de pedidos por cliente, ótimo pra uniforme recorrente.",
        "Financeiro e NF-e. Sinal, saldo e emissão de nota no plano Profissional.",
      ],
    },
    steps: [
      "Crie sua conta grátis em 1 minuto.",
      "Cadastre seus serviços e preços (ou mande a lista pra gente que deixamos pronto pra você).",
      "Lance o primeiro pedido e acompanhe tudo pelo celular.",
    ],
    faq: [
      {
        question: "Calcula preço por mil pontos?",
        answer:
          "Sim, a calculadora tem o modo por pontos e o modo por horas.",
      },
      {
        question: "Serve pra bordado em boné, camiseta e toalha?",
        answer:
          "Sim. Você cadastra o tipo de peça no pedido ou no catálogo.",
      },
      {
        question: "Posso anexar a imagem do bordado?",
        answer: "Sim, a imagem aparece na ficha técnica do pedido.",
      },
      {
        question: "Tem teste grátis?",
        answer: "7 dias, sem cartão.",
      },
    ],
    finalCta: {
      text: "Cobre o preço certo em cada bordado.",
      button: "Testar 7 dias grátis",
    },
  },

  "sistema-para-confeccao-de-uniformes": {
    slug: "sistema-para-confeccao-de-uniformes",
    title: "Sistema para Confecção de Uniformes | Pedidos e Produção | Ateliê Pro",
    description:
      "Gerencie pedidos de uniformes por empresa: grade de tamanhos, artes, etapas de produção, pagamentos e NF-e. Teste o Ateliê Pro grátis por 7 dias.",
    h1: "Sistema para confecção de uniformes: pedidos por empresa, do corte à entrega",
    subtitle:
      "Quantidades por tamanho, logo da empresa, etapas de produção e cobrança organizadas para pedidos grandes e recorrentes.",
    problems: {
      title: "Você se identifica?",
      items: [
        "Pedido de 80 peças em papel. Tamanho, cor e nome bordado anotados em lugares diferentes.",
        "Recompra sem histórico. A empresa pede de novo e ninguém lembra o modelo nem a arte do último pedido.",
        "Cobrança atrasada. Sinal, parcelas e nota fiscal controlados em planilha.",
      ],
    },
    solutions: {
      title: "Como o Ateliê Pro resolve",
      items: [
        "Histórico por cliente/empresa. Repita um pedido antigo com 1 clique (duplicar pedido).",
        "Ficha técnica completa. Arte, posição, quantidades e observações para a produção.",
        "Timeline de produção personalizável. Corte, costura, estampa/bordado, acabamento, entrega.",
        "Orçamento profissional no WhatsApp.",
        "Contas a receber e NF-e. Controle de sinal e saldo, emissão de NF-e (Profissional).",
        "Equipe no sistema. Até 3 usuários no Profissional, até 5 no Plus.",
      ],
    },
    steps: [
      "Crie sua conta grátis em 1 minuto.",
      "Cadastre seus serviços e preços (ou mande a lista pra gente que deixamos pronto pra você).",
      "Lance o primeiro pedido e acompanhe tudo pelo celular.",
    ],
    faq: [
      {
        question: "Consigo duplicar um pedido antigo?",
        answer: 'Sim, use "Duplicar" no pedido.',
      },
      {
        question: "Emite nota para empresa?",
        answer: "Sim, NF-e no plano Profissional.",
      },
      {
        question: "Quantas pessoas podem usar?",
        answer: "Básico 1, Profissional até 3, Plus até 5.",
      },
      {
        question: "Funciona no computador da produção?",
        answer: "Sim, abre em qualquer navegador.",
      },
    ],
    finalCta: {
      text: "Pedidos grandes sem dor de cabeça.",
      button: "Testar 7 dias grátis",
    },
  },

  "ordem-de-servico-costureira": {
    slug: "ordem-de-servico-costureira",
    title: "Ordem de Serviço para Costureira | Modelo Digital Grátis | Ateliê Pro",
    description:
      "Crie ordem de serviço de costura com cliente, peça, serviço, prazo e valor, e envie pelo WhatsApp. Modelo digital grátis por 7 dias no Ateliê Pro.",
    h1: "Ordem de serviço para costureira, digital e pronta pra enviar no WhatsApp",
    subtitle:
      "Cada peça que entra ganha número, prazo, valor e status. A cliente recebe o comprovante e você nunca mais perde um pedido.",
    problems: {
      title: "Por que usar ordem de serviço",
      items: [
        "Evita discussão. Fica registrado o que foi combinado: serviço, valor, prazo e sinal.",
        "Ajuda a achar a peça. Número do pedido na etiqueta e no sistema.",
        "Passa profissionalismo. A cliente recebe o comprovante no WhatsApp.",
      ],
    },
    solutions: {
      title: "O que vai na ordem de serviço do Ateliê Pro",
      items: [
        "Número do pedido e data de entrada",
        "Cliente e telefone",
        "Peças e serviços (ex.: barra, zíper, ajuste de cintura)",
        "Valor, sinal pago e saldo",
        "Prazo de prova e de entrega",
        "Observações e foto da peça",
        "Status: recebido → em produção → pronto → entregue",
      ],
    },
    steps: [
      "Crie sua conta grátis em 1 minuto.",
      "Cadastre seus serviços e preços (ou mande a lista pra gente que deixamos pronto pra você).",
      "Lance o primeiro pedido e acompanhe tudo pelo celular.",
    ],
    faq: [
      {
        question: "Posso imprimir a ordem de serviço?",
        answer: "Sim, o pedido tem impressão e recibo de retirada.",
      },
      {
        question: "Envia pelo WhatsApp?",
        answer: "Sim, em 1 clique.",
      },
      {
        question: "Tem modelo grátis?",
        answer:
          'Use grátis por 7 dias, sem cartão. Veja também nosso modelo de ficha técnica em /modelo-ficha-tecnica-costura.',
      },
    ],
    finalCta: {
      text: "Sua próxima peça já com ordem de serviço.",
      button: "Testar 7 dias grátis",
    },
  },
}
