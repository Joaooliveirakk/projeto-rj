import palavrasCantadasCover from '../../assets/images/rj-autor/palavras-cantadas-cover.png'
import palavrasCantadasEditorial from '../../assets/images/rj-autor/palavras-cantadas-editorial.png'
import bioquimicaGeralEBasicaCover from '../../assets/images/rj-autor/bioquimica-geral-e-basica-cover.png'
import bioquimicaGeralEBasicaEditorial from '../../assets/images/rj-autor/bioquimica-geral-e-basica-editorial.png'
import umDiaNaPraiaCover from '../../assets/images/rj-autor/um-dia-na-praia-cover.jpeg'
import umDiaNaPraiaEditorial from '../../assets/images/rj-autor/um-dia-na-praia-editorial.jpeg'
import aMaltaDaQuintaCover from '../../assets/images/rj-autor/a-malta-da-quinta-cover.jpeg'
import aMaltaDaQuintaEditorial from '../../assets/images/rj-autor/a-malta-da-quinta-editorial.jpeg'
import remizioJuniorFamilia from '../../assets/images/rj-autor/remizio-junior-familia.jpeg'

const books = [
  {
    id: 'palavras-cantadas',
    title: 'Palavras Cantadas',
    year: '2024',
    yearPending: false,
    editorialLine: 'poetry',
    lineLabel: 'Poesia',
    lineTitle: 'Afeto, memoria e escuta',
    lineMicrocopy: 'Ler com calma.',
    category: 'Poesia',
    authorDisplay: 'Remizio Junior',
    authorType: 'Autor',
    relationshipToRJ: 'Eixo autoral da pagina',
    supportNote: '',
    featured: true,
    shortDescription:
      'Livro de poesia construido a partir de cotidiano, afeto, memoria e observacao, com uma escrita direta e sensivel.',
    longDescription:
      'Em Palavras Cantadas, a escrita de Remizio Junior se aproxima do que permanece depois da leitura: afeto, memoria, escuta e presenca.',
    supportDescription:
      'Uma entrada sensivel para o conjunto da obra.',
    credits: [],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em atualizacao',
    coverStatusLabel: 'Edicao em circulacao',
    coverImage: palavrasCantadasCover,
    coverImageAlt:
      'Livro Palavras Cantadas em composicao editorial frontal sobre superficie clara.',
    editorialImage: palavrasCantadasEditorial,
    editorialImageAlt:
      'Livro Palavras Cantadas em composicao editorial horizontal com partituras ao redor.',
  },
  {
    id: 'bioquimica-geral-e-basica',
    title: 'Bioquimica Geral e Basica',
    year: '2023',
    yearPending: false,
    editorialLine: 'academic',
    lineLabel: 'Academica',
    lineTitle: 'Clareza para formar',
    lineMicrocopy: 'Ensino objetivo.',
    category: 'Ciencias da saude e biologicas',
    authorDisplay: 'Remizio Junior',
    authorType: 'Autor',
    relationshipToRJ: 'Eixo autoral da pagina',
    supportNote: '',
    featured: false,
    shortDescription:
      'Obra voltada a estudantes das areas da saude e biologicas, organizada para apresentar fundamentos de bioquimica com clareza e utilidade didatica.',
    longDescription:
      'Livro tecnico que apresenta os fundamentos da bioquimica com estrutura objetiva, leitura clara e vocacao formativa.',
    supportDescription:
      'Base tecnica com leitura direta e didatica.',
    credits: [],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em atualizacao',
    coverStatusLabel: 'Edicao em circulacao',
    coverImage: bioquimicaGeralEBasicaCover,
    coverImageAlt:
      'Livro Bioquimica Geral e Basica em composicao editorial sobre mesa de estudo.',
    editorialImage: bioquimicaGeralEBasicaEditorial,
    editorialImageAlt:
      'Livro Bioquimica Geral e Basica em composicao horizontal com formulas ao redor.',
  },
  {
    id: 'um-dia-na-praia',
    title: 'Um Dia na Praia',
    year: 'Em definicao',
    yearPending: true,
    editorialLine: 'children-nature',
    lineLabel: 'Infantil educativa',
    lineTitle: 'Natureza como descoberta',
    lineMicrocopy: 'Curiosidade em movimento.',
    category: 'Literatura infantil',
    authorDisplay: 'Remizio Junior',
    authorType: 'Autor',
    relationshipToRJ: 'Eixo autoral da pagina',
    supportNote: '',
    featured: false,
    shortDescription:
      'Obra infantil que aproxima a crianca da natureza e do oceano por meio de descoberta, curiosidade e educacao ambiental.',
    longDescription:
      'Livro infantil voltado a descoberta do mundo natural, com observacao, ludicidade e uma relacao proxima com o ambiente.',
    supportDescription:
      'Infancia, natureza e leitura em chave de descoberta.',
    credits: ['Ilustracoes de Ralph Prado'],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em atualizacao',
    coverStatusLabel: 'Edicao em desenvolvimento',
    coverImage: umDiaNaPraiaCover,
    coverImageAlt:
      'Livro Um Dia na Praia em composicao editorial com ambientacao marinha.',
    editorialImage: umDiaNaPraiaEditorial,
    editorialImageAlt:
      'Livro Um Dia na Praia em composicao editorial horizontal com corais e fundo marinho.',
  },
  {
    id: 'a-malta-da-quinta',
    title: 'A Malta da Quinta',
    year: 'Em definicao',
    yearPending: true,
    editorialLine: 'children-imagination',
    lineLabel: 'Infantil afetiva',
    lineTitle: 'Imaginacao em familia',
    lineMicrocopy: 'Nova voz em formacao.',
    category: 'Literatura infantil',
    authorDisplay: 'Louise Lasneau',
    authorType: 'Autora mirim',
    relationshipToRJ: 'Projeto apresentado com autoria propria',
    supportNote: 'Com apoio editorial de Remizio Junior.',
    badge: 'Autora mirim',
    featured: false,
    shortDescription:
      'Livro de Louise Lasneau, desenvolvido com apoio do pai, Remizio Junior, em torno de aventura, afeto e imaginacao.',
    longDescription:
      'A Malta da Quinta apresenta a voz de Louise Lasneau em uma narrativa infantil marcada por aventura, imaginacao e vinculo afetivo, com Remizio Junior em papel de apoio editorial.',
    supportDescription:
      'Uma presenca convidada, com autoria claramente assumida.',
    credits: ['Autoria de Louise Lasneau', 'Apoio editorial de Remizio Junior'],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em atualizacao',
    coverStatusLabel: 'Edicao em desenvolvimento',
    coverImage: aMaltaDaQuintaCover,
    coverImageAlt:
      'Livro A Malta da Quinta em composicao editorial com atmosfera campestre.',
    editorialImage: aMaltaDaQuintaEditorial,
    editorialImageAlt:
      'Livro A Malta da Quinta em composicao editorial horizontal com cerca, feno e elementos campestres.',
  },
]

const featuredBook = books.find((book) => book.featured)

export const rjAutorContent = {
  hero: {
    eyebrow: 'RJ Autor',
    headline: 'Livros entre ciencia, formacao e imaginacao.',
    subheadline:
      'Esta pagina reune a obra autoral de Remizio Junior em quatro frentes: poesia, formacao, literatura infantil e projetos compartilhados em familia. Cada titulo aparece com autoria clara, contexto editorial e lugar definido dentro do conjunto.',
    primaryAction: {
      label: 'Explorar a biblioteca',
      href: '#biblioteca',
    },
    secondaryAction: {
      label: 'Ver o destaque',
      href: '#destaque',
    },
    tertiaryAction: {
      label: 'Conhecer o autor',
      href: '#autor',
    },
    microcopy:
      'Uma biblioteca organizada para leitura, consulta e descoberta.',
    supportPanel: {
      kicker: 'Direcao editorial',
      title: 'Uma obra diversa, conduzida por um mesmo criterio.',
      body:
        'Mesmo quando muda o genero, a escrita preserva clareza, observacao e relacao humana com o leitor.',
    },
    chapterNav: [
      {
        label: 'Linhas da obra',
        href: '#linhas',
      },
      {
        label: 'Obra em destaque',
        href: '#destaque',
      },
      {
        label: 'Biblioteca',
        href: '#biblioteca',
      },
      {
        label: 'Autor',
        href: '#autor',
      },
    ],
    asideLabel: 'Selecao de titulos',
    asideBody:
      'Capas, cenas editoriais e informacoes essenciais para percorrer a obra sem excesso de ornamento.',
  },
  editorialLines: {
    eyebrow: 'Linhas da obra',
    title: 'Quatro entradas para a mesma obra.',
    intro:
      'A pagina organiza os livros por frentes de leitura. Em vez de misturar tudo, cada linha mostra com clareza como o trabalho se desdobra e o que permanece constante entre os titulos.',
    items: books.map((book) => ({
      id: book.editorialLine,
      lineLabel: book.lineLabel,
      title: book.lineTitle,
      description:
        book.editorialLine === 'academic'
          ? 'Conteudo tecnico escrito para formar com objetividade, clareza e rigor.'
          : book.editorialLine === 'poetry'
            ? 'Textos guiados por memoria, escuta, cotidiano e permanencia do afeto.'
            : book.editorialLine === 'children-nature'
              ? 'Leitura infantil voltada a descoberta da natureza e a curiosidade como aprendizado.'
              : 'Projeto apresentado com autoria propria, em chave de aventura, afeto e imaginacao compartilhada.',
      microcopy: book.lineMicrocopy,
    })),
    closing:
      'Generos diferentes, um criterio editorial continuo.',
  },
  featuredSection: {
    eyebrow: 'Obra em destaque',
    title: featuredBook.title,
    intro:
      'Palavras Cantadas abre a pagina por condensar a face mais intima da escrita.',
    paragraphs: [
      featuredBook.longDescription,
      'O livro funciona como porta de entrada para a pagina porque apresenta o gesto mais sensivel da obra sem isolar o restante da biblioteca.',
    ],
    supportLabel: 'Leitura de entrada',
    supportCopy:
      'O destaque inicial ajuda a situar o tom da pagina e o lugar da poesia dentro do conjunto.',
    primaryAction: {
      label: 'Comprar a obra',
    },
    secondaryAction: {
      label: 'Explorar outros titulos',
      href: '#biblioteca',
    },
    detailList: [
      'Edicao publicada em 2024',
      'Linha poetica',
      'Canal oficial em atualizacao',
    ],
  },
  booksSection: {
    eyebrow: 'Biblioteca',
    title: 'Titulos publicados e em desenvolvimento',
    intro:
      'Cada obra aparece com autoria, linha editorial, descricao breve e status de disponibilidade, sem promessas artificiais e sem inflar o que ainda esta em percurso.',
    closing:
      'O eixo autoral permanece claro, enquanto projetos convidados entram com credito preciso.',
  },
  aboutAuthor: {
    eyebrow: 'Sobre o autor',
    title: 'Formacao tecnica, repertorio humano e escrita propria.',
    paragraphs: [
      'Remizio Junior constroi sua obra a partir de uma trajetoria em que ciencia, docencia, observacao da vida e sensibilidade literaria se fortalecem mutuamente.',
      'Biologo, ecologo, professor, profissional de saude e autor, reune na escrita clareza de pensamento, base formativa e imaginacao sem perder proximidade humana.',
    ],
    note:
      'Essa base nao entra como exibicao de curriculo. Ela aparece como origem de uma obra que atravessa conhecimento, poesia, infancia e descoberta com unidade.',
    noteLabel: 'Base da escrita',
    image: {
      src: remizioJuniorFamilia,
      alt:
        'Remizio Junior com a familia em retrato ao ar livre a beira-mar.',
      width: 1000,
      height: 1200,
      objectPosition: '50% 38%',
      kicker: 'Retrato autoral',
      captionLabel: 'Dimensao humana da pagina',
      caption:
        'O retrato aproxima o visitante da parte afetiva que tambem sustenta a escrita.',
    },
    credentialsIntro:
      'Areas de atuacao que ampliam repertorio e ajudam a sustentar a unidade da obra.',
    credentials: [
      'Biologo',
      'Ecologo',
      'Professor',
      'Profissional de saude',
      'Autor',
    ],
    themesLabel: 'Temas recorrentes',
    themesIntro:
      'Mesmo quando mudam o genero, o leitor ou a forma de entrada, alguns eixos continuam costurando os livros.',
    themesAriaLabel: 'Temas centrais da obra de Remizio Junior',
    themes: [
      'Conhecimento',
      'Sensibilidade',
      'Infancia',
      'Natureza',
      'Imaginacao',
      'Afeto',
      'Memoria',
    ],
  },
  closing: {
    eyebrow: 'Explorar a biblioteca',
    title: 'Escolha por onde comecar.',
    description:
      'A pagina reune os livros centrais e os projetos convidados com autoria clara, contexto editorial e informacoes objetivas de circulacao. Percorra os titulos no seu ritmo e acompanhe os canais oficiais quando cada obra estiver disponivel.',
    primaryAction: {
      label: 'Ver a biblioteca',
      href: '#biblioteca',
    },
    secondaryAction: {
      label: 'Rever o destaque',
      href: '#destaque',
    },
  },
  books,
  featuredBook,
}
