import instructorPhoto from '../../assets/images/dr1.png'

export const rjAcademyContent = {
  hero: {
    eyebrow: 'RJ Academy',
    leadParts: [
      { text: 'Formação online em ' },
      { text: 'harmonização facial', highlight: true },
      { text: ' com ' },
      { text: 'método', highlight: true },
      { text: ', ' },
      { text: 'critério clínico', highlight: true },
      { text: ' e ' },
      { text: 'segurança', highlight: true },
      { text: ' para profissionais de saúde habilitados.' },
    ],
    vsl: {
      src: '',
      poster: null,
      type: 'iframe',
      alt: 'Vídeo de apresentação do curso RJ Academy',
      kicker: 'Apresentação principal',
      placeholderTitle: 'Assista à apresentação da RJ Academy',
      placeholderText:
        'Use este espaço para a apresentação principal da oferta, do contexto do curso e do convite à inscrição.',
    },
    notificationCards: [
      {
        status: 'Testemunho recorrente',
        author: 'Biomédica habilitada',
        role: 'Turma online',
        message:
          'A sequência de avaliação tornou o raciocínio muito mais claro e ajudou-me a deixar de improvisar.',
      },
      {
        status: 'Perceção de valor',
        author: 'Dentista',
        role: 'Participante RJ Academy',
        message:
          'O curso organiza ciência, leitura facial e conduta de forma simples de aplicar em consulta.',
      },
      {
        status: 'Segurança clínica',
        author: 'Médica',
        role: 'Formação contínua',
        message:
          'O maior diferencial foi aprender a decidir com critério antes da técnica, e não apenas memorizar protocolos.',
      },
    ],
    feedbackEyebrow: 'Estrutura preparada para testemunhos validados',
    primaryAction: {
      label: 'Reservar lugar',
      href: '#purchase-placeholder',
    },
    secondaryAction: {
      label: 'Conhecer o método RJ Con7pt',
      href: '#metodo',
    },
    microcopy: 'Curso destinado exclusivamente a profissionais de saúde habilitados.',
  },

  methodology: {
    eyebrow: 'Método exclusivo',
    title: 'RJ Con7pt',
    titleEmphasis: 'o protocolo autoral do Dr. Remizio.',
    intro:
      'O RJ Con7pt foi desenvolvido pelo próprio Dr. Remizio para estruturar a tomada de decisão em harmonização facial. Em vez de olhar para técnicas isoladas, o formando aprende uma sequência de sete etapas que liga avaliação, planeamento, execução e acompanhamento.',
    highlightLabel: 'Porque resulta',
    highlight:
      'Quando a apresentação explica um mecanismo próprio e inteligível, a proposta do curso ganha clareza. O RJ Con7pt funciona como a ponte entre a promessa e a aplicação prática.',
    steps: [
      {
        number: '01',
        title: 'Leitura do contexto clínico',
        description:
          'Compreender a queixa, o objetivo, o histórico e a expectativa antes de qualquer decisão técnica.',
      },
      {
        number: '02',
        title: 'Mapeamento anatómico',
        description:
          'Reconhecer estruturas, zonas de risco e referências essenciais para uma abordagem segura.',
      },
      {
        number: '03',
        title: 'Diagnóstico facial dirigido',
        description:
          'Observar proporções, sinais de envelhecimento e necessidades reais de cada rosto.',
      },
      {
        number: '04',
        title: 'Construção do plano',
        description:
          'Definir estratégia, sequência e combinação de procedimentos com critério individualizado.',
      },
      {
        number: '05',
        title: 'Técnica com previsibilidade',
        description:
          'Aplicar protocolos práticos ligando material, região, profundidade e naturalidade.',
      },
      {
        number: '06',
        title: 'Contenção de intercorrências',
        description:
          'Antecipar riscos, identificar sinais de alerta e agir com maior preparação perante complicações.',
      },
      {
        number: '07',
        title: 'Pós-conduta e refinamento',
        description:
          'Acompanhar o caso, rever condutas e consolidar um padrão de melhoria contínua.',
      },
    ],
  },

  overview: {
    eyebrow: 'Transformação prática',
    title: 'O que passa',
    titleEmphasis: 'a fazer com mais segurança.',
    intro:
      'O percurso da RJ Academy foi desenhado para tornar a aprendizagem aplicável desde a leitura inicial do caso até à execução técnica e ao acompanhamento clínico.',
    pillars: [
      {
        icon: 'science',
        title: 'Base científica objetiva',
        description:
          'Anatomia, fisiologia e farmacologia surgem como suporte real para a decisão clínica.',
      },
      {
        icon: 'visibility',
        title: 'Leitura facial com critério',
        description:
          'Desenvolve um olhar mais estruturado para avaliar proporções, sinais e prioridades.',
      },
      {
        icon: 'hub',
        title: 'Método RJ Con7pt',
        description:
          'A formação organiza a prática numa sequência clara para diagnosticar, planear e conduzir.',
      },
      {
        icon: 'workspace_premium',
        title: 'Conduta mais segura',
        description:
          'Cada etapa reforça previsibilidade, naturalidade e prevenção de intercorrências.',
      },
    ],
  },

  curriculum: {
    eyebrow: 'Conteúdo programático',
    title: 'Módulos do',
    titleEmphasis: 'curso.',
    intro:
      'O percurso parte dos fundamentos e avança até aos protocolos de aplicação e gestão de intercorrências. Cada módulo prepara a etapa seguinte.',
    modules: [
      {
        number: 1,
        title: 'Fundamentos de Anatomia Facial',
        description:
          'Base anatómica essencial para uma prática segura em harmonização facial.',
        topics: [
          'Anatomia topográfica da face',
          'Planos de segurança e zonas de risco',
          'Vascularização e inervação facial',
        ],
      },
      {
        number: 2,
        title: 'Farmacologia Aplicada',
        description:
          'Conhecimento dos materiais e substâncias utilizados nos procedimentos.',
        topics: [
          'Ácido hialurónico: propriedades e reologia',
          'Toxina botulínica: mecanismo de ação',
          'Bioestimuladores e respetivas indicações',
        ],
      },
      {
        number: 3,
        title: 'Avaliação e Leitura Facial',
        description:
          'Desenvolvimento do olhar clínico para um planeamento individualizado.',
        topics: [
          'Análise de proporções e simetria',
          'Envelhecimento facial: padrões e graus',
          'Planeamento de tratamento por caso',
        ],
      },
      {
        number: 4,
        title: 'Protocolos de Aplicação',
        description:
          'Técnicas de aplicação com foco na segurança e num resultado natural.',
        topics: [
          'Técnicas de preenchimento por região',
          'Protocolos de toxina botulínica',
          'Combinação de técnicas e sequenciação',
        ],
      },
      {
        number: 5,
        title: 'Gestão de Intercorrências',
        description:
          'Preparação para identificar, prevenir e abordar complicações.',
        topics: [
          'Prevenção e identificação de sinais de alerta',
          'Protocolos de intervenção imediata',
          'Documentação e acompanhamento pós-procedimento',
        ],
      },
    ],
    totalHours: 'Duração total estimada: 40 horas de conteúdo',
  },

  differentials: {
    eyebrow: 'Diferenciais',
    title: 'Porque esta formação',
    titleEmphasis: 'ganha força na decisão de compra.',
    intro:
      'A proposta da RJ Academy combina prática clínica, didática, método autoral e uma organização clara da informação para reforçar a decisão de inscrição.',
    items: [
      {
        icon: 'clinical_notes',
        title: 'Prática clínica real',
        description:
          'Conteúdo construído por quem vive a harmonização facial no acompanhamento e não apenas na teoria.',
      },
      {
        icon: 'school',
        title: 'Didática de formação',
        description:
          'Aulas estruturadas para acelerar compreensão, fixação e aplicação progressiva.',
      },
      {
        icon: 'hub',
        title: 'Método proprietário',
        description:
          'O RJ Con7pt organiza o raciocínio do formando e diferencia a proposta ao longo da apresentação.',
      },
      {
        icon: 'verified',
        title: 'Certificação incluída',
        description:
          'O curso inclui comprovativo de conclusão com duração total e conteúdo programático.',
      },
      {
        icon: 'devices',
        title: 'Acesso flexível',
        description:
          'Estude ao seu ritmo, em diferentes dispositivos, com uma experiência pensada para formação online.',
      },
      {
        icon: 'shield_with_heart',
        title: 'Segurança como prioridade',
        description:
          'Todo o percurso reforça decisão responsável, leitura de risco e gestão de intercorrências.',
      },
    ],
  },

  instructor: {
    eyebrow: 'Criado por quem vive a prática',
    title: 'Dr. Remizio',
    titleEmphasis: 'Junior.',
    name: 'Remizio Junior',
    paragraphs: [
      'Médico com atuação em harmonização facial e estética, Remizio Junior alia prática clínica diária à experiência em ensino e à construção de raciocínio técnico para profissionais de saúde.',
      'A sua proposta dentro da RJ Academy é formar critério. O foco não está apenas em ensinar técnicas, mas em desenvolver uma forma mais segura e estratégica de avaliar, planear e conduzir cada caso.',
    ],
    credentials: [
      'Médico com atuação em harmonização facial',
      'Experiência em docência e formação de profissionais',
      'Criador do método RJ Con7pt',
      'Fundador do ecossistema Universo RJ',
    ],
    quote:
      'A técnica ganha valor quando nasce de uma leitura correta do caso. O objetivo da RJ Academy é formar essa base de decisão.',
    image: {
      src: instructorPhoto,
      alt: 'Dr. Remizio Junior',
    },
  },

  targetAudience: {
    eyebrow: 'Público-alvo',
    title: 'Para quem o curso',
    titleEmphasis: 'foi concebido.',
    intro:
      'A RJ Academy foi pensada para profissionais de saúde que pretendem iniciar ou aprofundar a sua atuação em harmonização facial com base técnica, método e segurança.',
    eligible: [
      'Médicos',
      'Dentistas',
      'Biomédicos com habilitação em estética',
      'Farmacêuticos com habilitação em estética',
      'Enfermeiros com especialização em estética',
    ],
    idealForLabel: 'Quando esta formação faz mais sentido',
    idealFor: [
      'Quando faz sentido deixar de ver a técnica como algo solto e ganhar uma linha de raciocínio.',
      'Quando se pretende construir uma base mais segura antes de ampliar procedimentos.',
      'Quando é necessário transformar conhecimento teórico em conduta clínica aplicável.',
    ],
    disclaimerLabel: 'Nota importante',
    disclaimer:
      'Este curso destina-se exclusivamente a profissionais de saúde habilitados, de acordo com a legislação em vigor. O conteúdo apresentado tem caráter educativo e não substitui a responsabilidade técnica individual de cada profissional na sua prática clínica.',
  },

  certification: {
    eyebrow: 'Certificação e acesso',
    title: 'O que o formando',
    titleEmphasis: 'recebe ao inscrever-se.',
    description:
      'Ao concluir todos os módulos, o profissional recebe um certificado de conclusão e percorre um percurso organizado para estudar com clareza e rever o conteúdo de forma objetiva.',
    details: [
      'Duração total do curso',
      'Conteúdo programático detalhado',
      'Dados do profissional e data de conclusão',
      'Válido como atividade complementar de formação contínua',
    ],
    supportLabel: 'Valor da formação',
    supportTitle: 'Uma oferta que mostra formação, método e aplicação.',
    supportText:
      'A página deixa claro que a inscrição não representa apenas acesso a aulas, mas também a uma metodologia autoral, certificação e desenvolvimento de critério clínico.',
  },

  closing: {
    eyebrow: 'Inscrição',
    title: 'Se a decisão é evoluir',
    titleEmphasis: 'com método, este é o próximo passo.',
    description:
      'Assista à apresentação, conheça o RJ Con7pt e avance para uma formação pensada para profissionais que procuram mais segurança, critério e clareza na harmonização facial.',
    primaryAction: {
      label: 'Reservar lugar',
      href: '#purchase-placeholder',
      ariaLabel: 'Ir para a página de compra do curso RJ Academy',
    },
    secondaryAction: {
      label: 'Voltar ao topo',
      href: '#hero',
    },
  },
}
