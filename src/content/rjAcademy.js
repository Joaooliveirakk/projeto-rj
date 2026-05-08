import instructorPhoto from '../../assets/images/dr1.png'

export const rjAcademyContent = {
  hero: {
    eyebrow: 'RJ Academy',
    leadParts: [
      { text: 'Formacao online em ' },
      { text: 'harmonizacao facial', highlight: true },
      { text: ' com ' },
      { text: 'metodo', highlight: true },
      { text: ', ' },
      { text: 'criterio clinico', highlight: true },
      { text: ' e ' },
      { text: 'seguranca', highlight: true },
      { text: ' para profissionais da saude habilitados.' },
    ],
    vsl: {
      src: '',
      poster: null,
      type: 'iframe',
      alt: 'Video de apresentacao do curso RJ Academy',
      kicker: 'VSL principal',
      placeholderTitle: 'Assista a apresentacao do RJ Academy',
      placeholderText:
        'Use este espaco para a VSL principal com a oferta, o contexto do curso e o convite para inscricao.',
    },
    notificationCards: [
      {
        status: 'Feedback recorrente',
        author: 'Biomedica habilitada',
        role: 'Turma online',
        message:
          'A sequencia de avaliacao deixou o raciocinio muito mais claro e me tirou do improviso.',
      },
      {
        status: 'Percepcao de valor',
        author: 'Dentista',
        role: 'Aluno RJ Academy',
        message:
          'O curso organiza ciencia, leitura facial e conduta de um jeito facil de aplicar no consultorio.',
      },
      {
        status: 'Seguranca clinica',
        author: 'Medica',
        role: 'Formacao continuada',
        message:
          'O diferencial foi aprender a decidir com criterio antes da tecnica, e nao apenas decorar protocolos.',
      },
    ],
    feedbackEyebrow: 'Estrutura pronta para depoimentos validados',
    primaryAction: {
      label: 'Garantir minha vaga',
      href: '#purchase-placeholder',
    },
    secondaryAction: {
      label: 'Conhecer o metodo RJ Con7pt',
      href: '#metodo',
    },
    microcopy: 'Curso destinado exclusivamente a profissionais da saude habilitados.',
  },

  methodology: {
    eyebrow: 'Metodo exclusivo',
    title: 'RJ Con7pt',
    titleEmphasis: 'o protocolo autoral do Dr. Remizio.',
    intro:
      'O RJ Con7pt foi desenvolvido pelo proprio Dr. Remizio para estruturar a tomada de decisao em harmonizacao facial. Em vez de enxergar tecnicas soltas, o aluno aprende uma sequencia de sete etapas que conecta avaliacao, planejamento, execucao e acompanhamento.',
    highlightLabel: 'Por que isso converte',
    highlight:
      'Quando a VSL apresenta um mecanismo proprio e inteligivel, a proposta do curso ganha clareza. O RJ Con7pt funciona como a ponte entre promessa e entrega pratica.',
    steps: [
      {
        number: '01',
        title: 'Leitura do contexto clinico',
        description:
          'Entender queixa, objetivo, historico e expectativa antes de qualquer decisao tecnica.',
      },
      {
        number: '02',
        title: 'Mapeamento anatomico',
        description:
          'Reconhecer estruturas, zonas de risco e referencias essenciais para uma conduta segura.',
      },
      {
        number: '03',
        title: 'Diagnostico facial dirigido',
        description:
          'Observar proporcoes, sinais do envelhecimento e necessidades reais de cada face.',
      },
      {
        number: '04',
        title: 'Construcao do plano',
        description:
          'Definir estrategia, sequencia e combinacao de procedimentos com criterio individualizado.',
      },
      {
        number: '05',
        title: 'Tecnica com previsibilidade',
        description:
          'Aplicar protocolos praticos conectando material, regiao, profundidade e naturalidade.',
      },
      {
        number: '06',
        title: 'Contencao de intercorrencias',
        description:
          'Antecipar riscos, identificar sinais de alerta e agir com mais preparo diante de complicacoes.',
      },
      {
        number: '07',
        title: 'Pos-conduta e refinamento',
        description:
          'Acompanhar o caso, revisar condutas e consolidar um padrao de melhora continua.',
      },
    ],
  },

  overview: {
    eyebrow: 'Transformacao pratica',
    title: 'O que voce passa',
    titleEmphasis: 'a executar com mais seguranca.',
    intro:
      'A trilha do RJ Academy foi desenhada para tornar o aprendizado aplicavel desde a leitura inicial do caso ate a execucao tecnica e o acompanhamento clinico.',
    pillars: [
      {
        icon: 'science',
        title: 'Base cientifica objetiva',
        description:
          'Anatomia, fisiologia e farmacologia aparecem como suporte real para a decisao clinica.',
      },
      {
        icon: 'visibility',
        title: 'Leitura facial com criterio',
        description:
          'Voce desenvolve um olhar mais estruturado para avaliar proporcoes, sinais e prioridades.',
      },
      {
        icon: 'hub',
        title: 'Metodo RJ Con7pt',
        description:
          'A formacao organiza a pratica em uma sequencia clara para diagnosticar, planejar e conduzir.',
      },
      {
        icon: 'workspace_premium',
        title: 'Conduta mais segura',
        description:
          'Cada etapa reforca previsibilidade, naturalidade e prevencao de intercorrencias.',
      },
    ],
  },

  curriculum: {
    eyebrow: 'Conteudo programatico',
    title: 'Modulos do',
    titleEmphasis: 'curso.',
    intro:
      'O percurso parte dos fundamentos e avanca ate protocolos de aplicacao e gestao de intercorrencias. Cada modulo prepara a etapa seguinte.',
    modules: [
      {
        number: 1,
        title: 'Fundamentos de Anatomia Facial',
        description:
          'Base anatomica essencial para a pratica segura em harmonizacao facial.',
        topics: [
          'Anatomia topografica da face',
          'Planos de seguranca e zonas de risco',
          'Vascularizacao e inervacao facial',
        ],
      },
      {
        number: 2,
        title: 'Farmacologia Aplicada',
        description:
          'Conhecimento dos materiais e substancias utilizados nos procedimentos.',
        topics: [
          'Acido hialuronico: propriedades e reologia',
          'Toxina botulinica: mecanismo de acao',
          'Bioestimuladores e suas indicacoes',
        ],
      },
      {
        number: 3,
        title: 'Avaliacao e Leitura Facial',
        description:
          'Desenvolvimento de olhar clinico para planejamento individualizado.',
        topics: [
          'Analise de proporcoes e simetria',
          'Envelhecimento facial: padroes e graus',
          'Planejamento de tratamento por caso',
        ],
      },
      {
        number: 4,
        title: 'Protocolos de Aplicacao',
        description:
          'Tecnicas de aplicacao com foco em seguranca e resultado natural.',
        topics: [
          'Tecnicas de preenchimento por regiao',
          'Protocolos de toxina botulinica',
          'Combinacao de tecnicas e sequenciamento',
        ],
      },
      {
        number: 5,
        title: 'Gestao de Intercorrencias',
        description:
          'Preparacao para identificar, prevenir e manejar complicacoes.',
        topics: [
          'Prevencao e identificacao de sinais de alerta',
          'Protocolos de manejo imediato',
          'Documentacao e acompanhamento pos-procedimento',
        ],
      },
    ],
    totalHours: 'Carga horaria total estimada: 40 horas de conteudo',
  },

  differentials: {
    eyebrow: 'Diferenciais',
    title: 'Por que esta formacao',
    titleEmphasis: 'ganha forca na decisao de compra.',
    intro:
      'A proposta do RJ Academy combina pratica clinica, didatica, metodo autoral e organizacao visual mais clara para sustentar a conversao da pagina.',
    items: [
      {
        icon: 'clinical_notes',
        title: 'Pratica clinica real',
        description:
          'Conteudo construido por quem vive a harmonizacao facial no atendimento e nao apenas na teoria.',
      },
      {
        icon: 'school',
        title: 'Didatica de formacao',
        description:
          'Aulas estruturadas para acelerar entendimento, fixacao e aplicacao progressiva.',
      },
      {
        icon: 'hub',
        title: 'Metodo proprietario',
        description:
          'O RJ Con7pt organiza o raciocinio do aluno e diferencia a oferta dentro da VSL.',
      },
      {
        icon: 'verified',
        title: 'Certificacao inclusa',
        description:
          'O curso entrega comprovacao de conclusao com carga horaria e conteudo programatico.',
      },
      {
        icon: 'devices',
        title: 'Acesso flexivel',
        description:
          'Estude no seu ritmo, em diferentes dispositivos, com uma experiencia pensada para consumo online.',
      },
      {
        icon: 'shield_with_heart',
        title: 'Seguranca como prioridade',
        description:
          'Toda a trilha reforca decisao responsavel, leitura de risco e manejo de intercorrencias.',
      },
    ],
  },

  instructor: {
    eyebrow: 'Criado por quem vive a pratica',
    title: 'Dr. Remizio',
    titleEmphasis: 'Junior.',
    name: 'Remizio Junior',
    paragraphs: [
      'Medico com atuacao em harmonizacao facial e estetica, Remizio Junior une pratica clinica diaria com experiencia em ensino e construcao de raciocinio tecnico para profissionais da saude.',
      'Sua proposta dentro do RJ Academy e formar criterio. O foco nao esta apenas em ensinar tecnicas, mas em desenvolver um modo mais seguro e estrategico de avaliar, planejar e conduzir cada caso.',
    ],
    credentials: [
      'Medico com atuacao em harmonizacao facial',
      'Experiencia em docencia e formacao de profissionais',
      'Criador do metodo RJ Con7pt',
      'Fundador do ecossistema Universo RJ',
    ],
    quote:
      'A tecnica ganha valor quando nasce de uma leitura correta do caso. O objetivo do RJ Academy e formar essa base de decisao.',
    image: {
      src: instructorPhoto,
      alt: 'Dr. Remizio Junior',
    },
  },

  targetAudience: {
    eyebrow: 'Publico-alvo',
    title: 'Para quem o curso',
    titleEmphasis: 'foi desenhado.',
    intro:
      'O RJ Academy foi pensado para profissionais da saude que desejam iniciar ou aprofundar sua atuacao em harmonizacao facial com base tecnica, metodo e seguranca.',
    eligible: [
      'Medicos',
      'Dentistas',
      'Biomedicos com habilitacao em estetica',
      'Farmaceuticos com habilitacao em estetica',
      'Enfermeiros com especializacao em estetica',
    ],
    idealForLabel: 'Quando esta formacao faz mais sentido',
    idealFor: [
      'Quando voce quer sair da sensacao de tecnica solta e ganhar linha de raciocinio.',
      'Quando deseja construir uma base mais segura antes de ampliar procedimentos.',
      'Quando precisa transformar conhecimento teorico em conduta clinica aplicavel.',
    ],
    disclaimerLabel: 'Nota importante',
    disclaimer:
      'Este curso destina-se exclusivamente a profissionais da saude habilitados conforme legislacao vigente. O conteudo apresentado tem carater educativo e nao substitui a responsabilidade tecnica individual de cada profissional na sua pratica clinica.',
  },

  certification: {
    eyebrow: 'Certificacao e acesso',
    title: 'O que o aluno',
    titleEmphasis: 'recebe ao entrar.',
    description:
      'Ao concluir todos os modulos, o profissional recebe um certificado de conclusao e percorre uma trilha organizada para estudar com clareza e revisar o conteudo de forma objetiva.',
    details: [
      'Carga horaria completa do curso',
      'Conteudo programatico detalhado',
      'Dados do profissional e data de conclusao',
      'Valido como atividade complementar de formacao continuada',
    ],
    supportLabel: 'Entrega percebida',
    supportTitle: 'Uma oferta que mostra formacao, metodo e aplicacao.',
    supportText:
      'A nova composicao da pagina deixa explicito que a compra nao e apenas acesso a aulas, mas a uma metodologia autoral, certificacao e desenvolvimento de criterio clinico.',
  },

  closing: {
    eyebrow: 'Inscricao',
    title: 'Se a sua decisao e evoluir',
    titleEmphasis: 'com metodo, este e o proximo passo.',
    description:
      'Assista a VSL, conheca o RJ Con7pt e avance para uma formacao pensada para profissionais que querem mais seguranca, mais criterio e mais clareza na harmonizacao facial.',
    primaryAction: {
      label: 'Garantir minha vaga',
      href: '#purchase-placeholder',
      ariaLabel: 'Ir para a pagina de compra do curso RJ Academy',
    },
    secondaryAction: {
      label: 'Voltar para o topo',
      href: '#hero',
    },
  },
}
