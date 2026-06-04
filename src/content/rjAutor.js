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
    lineTitle: 'Afeto, memória e escuta',
    lineMicrocopy: 'Ler com calma.',
    category: 'Poesia',
    authorDisplay: 'Remízio Júnior',
    authorType: 'Autor',
    relationshipToRJ: 'Eixo autoral da página',
    supportNote: '',
    featured: true,
    shortDescription:
      'Livro de poesia construído a partir do quotidiano, do afeto, da memória e da observação, com uma escrita direta e sensível.',
    longDescription:
      'Em Palavras Cantadas, a escrita de Remizio Junior aproxima-se do que permanece depois da leitura: afeto, memória, escuta e presença.',
    supportDescription:
      'Uma entrada sensível para o conjunto da obra.',
    credits: [],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em atualização',
    coverStatusLabel: 'Edição em circulação',
    coverImage: palavrasCantadasCover,
    coverImageAlt:
      'Livro Palavras Cantadas em composição editorial frontal sobre superfície clara.',
    editorialImage: palavrasCantadasEditorial,
    editorialImageAlt:
      'Livro Palavras Cantadas em composição editorial horizontal com partituras em redor.',
  },
  {
    id: 'bioquimica-geral-e-basica',
    title: 'Bioquimica Geral e Basica',
    year: '2023',
    yearPending: false,
    editorialLine: 'academic',
    lineLabel: 'Académica',
    lineTitle: 'Clareza para formar',
    lineMicrocopy: 'Ensino objetivo.',
    category: 'Ciências da saúde e biológicas',
    authorDisplay: 'Remízio Júnior',
    authorType: 'Autor',
    relationshipToRJ: 'Eixo autoral da página',
    supportNote: '',
    featured: false,
    shortDescription:
      'Obra dirigida a estudantes das áreas da saúde e das ciências biológicas, organizada para apresentar fundamentos de bioquímica com clareza e utilidade pedagógica.',
    longDescription:
      'Livro técnico que apresenta os fundamentos da bioquímica com estrutura objetiva, leitura clara e vocação formativa.',
    supportDescription:
      'Base técnica com leitura direta e pedagógica.',
    credits: [],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em atualização',
    coverStatusLabel: 'Edição em circulação',
    coverImage: bioquimicaGeralEBasicaCover,
    coverImageAlt:
      'Livro Bioquimica Geral e Basica em composição editorial sobre mesa de estudo.',
    editorialImage: bioquimicaGeralEBasicaEditorial,
    editorialImageAlt:
      'Livro Bioquimica Geral e Basica em composição horizontal com fórmulas em redor.',
  },
  {
    id: 'um-dia-na-praia',
    title: 'Um Dia na Praia',
    year: 'Por definir',
    yearPending: true,
    editorialLine: 'children-nature',
    lineLabel: 'Infantil educativa',
    lineTitle: 'Natureza como descoberta',
    lineMicrocopy: 'Curiosidade em movimento.',
    category: 'Literatura infantil',
    authorDisplay: 'Remízio Júnior',
    authorType: 'Autor',
    relationshipToRJ: 'Eixo autoral da página',
    supportNote: '',
    featured: false,
    shortDescription:
      'Obra infantil que aproxima a criança da natureza e do oceano através da descoberta, da curiosidade e da educação ambiental.',
    longDescription:
      'Livro infantil orientado para a descoberta do mundo natural, com observação, ludicidade e uma relação próxima com o ambiente.',
    supportDescription:
      'Infância, natureza e leitura em chave de descoberta.',
    credits: ['Ilustrações de Ralph Prado'],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em atualização',
    coverStatusLabel: 'Edição em desenvolvimento',
    coverImage: umDiaNaPraiaCover,
    coverImageAlt:
      'Livro Um Dia na Praia em composição editorial com ambientação marinha.',
    editorialImage: umDiaNaPraiaEditorial,
    editorialImageAlt:
      'Livro Um Dia na Praia em composição editorial horizontal com corais e fundo marinho.',
  },
  {
    id: 'a-malta-da-quinta',
    title: 'A Malta da Quinta',
    year: 'Por definir',
    yearPending: true,
    editorialLine: 'children-imagination',
    lineLabel: 'Infantil afetiva',
    lineTitle: 'Imaginação em família',
    lineMicrocopy: 'Nova voz em formação.',
    category: 'Literatura infantil',
    authorDisplay: 'Louise Lasneau',
    authorType: 'Autora jovem',
    relationshipToRJ: 'Projeto apresentado com autoria própria',
    supportNote: 'Com apoio editorial de Remízio Júnior.',
    badge: 'Autora jovem',
    featured: false,
    shortDescription:
      'Livro de Louise Lasneau, desenvolvido com o apoio do pai, Remizio Junior, em torno da aventura, do afeto e da imaginação.',
    longDescription:
      'A Malta da Quinta apresenta a voz de Louise Lasneau numa narrativa infantil marcada por aventura, imaginação e vínculo afetivo, com Remizio Junior num papel de apoio editorial.',
    supportDescription:
      'Uma presença convidada, com autoria claramente assumida.',
    credits: ['Autoria de Louise Lasneau', 'Apoio editorial de Remizio Junior'],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em atualização',
    coverStatusLabel: 'Edição em desenvolvimento',
    coverImage: aMaltaDaQuintaCover,
    coverImageAlt:
      'Livro A Malta da Quinta em composição editorial com atmosfera campestre.',
    editorialImage: aMaltaDaQuintaEditorial,
    editorialImageAlt:
      'Livro A Malta da Quinta em composição editorial horizontal com cerca, feno e elementos campestres.',
  },
]

const featuredBook = books.find((book) => book.featured)

export const rjAutorContent = {
  hero: {
    eyebrow: 'RJ Autor',
    headline: 'Livros entre ciência, formação e imaginação.',
    subheadline:
      'Esta página reúne a obra autoral de Remizio Junior em quatro frentes: poesia, formação, literatura infantil e projetos partilhados em família. Cada título surge com autoria clara, contexto editorial e lugar definido dentro do conjunto.',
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
      kicker: 'Direção editorial',
      title: 'Uma obra diversa, conduzida pelo mesmo critério.',
      body:
        'Mesmo quando muda de género, a escrita preserva clareza, observação e relação humana com o leitor.',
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
    asideLabel: 'Seleção de títulos',
    asideBody:
      'Capas, cenas editoriais e informações essenciais para percorrer a obra sem excesso de ornamento.',
  },
  editorialLines: {
    eyebrow: 'Linhas da obra',
    title: 'Quatro entradas para a mesma obra.',
    intro:
      'A página organiza os livros por frentes de leitura. Em vez de misturar tudo, cada linha mostra com clareza como o trabalho se desdobra e o que permanece constante entre os títulos.',
    items: books.map((book) => ({
      id: book.editorialLine,
      lineLabel: book.lineLabel,
      title: book.lineTitle,
      description:
        book.editorialLine === 'academic'
          ? 'Conteúdo técnico escrito para formar com objetividade, clareza e rigor.'
          : book.editorialLine === 'poetry'
            ? 'Textos orientados por memória, escuta, quotidiano e permanência do afeto.'
            : book.editorialLine === 'children-nature'
              ? 'Leitura infantil orientada para a descoberta da natureza e para a curiosidade como aprendizagem.'
              : 'Projeto apresentado com autoria própria, numa chave de aventura, afeto e imaginação partilhada.',
      microcopy: book.lineMicrocopy,
    })),
    closing:
      'Géneros diferentes, um critério editorial contínuo.',
  },
  featuredSection: {
    eyebrow: 'Obra em destaque',
    title: featuredBook.title,
    intro:
      'Palavras Cantadas abre a página por condensar a face mais íntima da escrita.',
    paragraphs: [
      featuredBook.longDescription,
      'O livro funciona como porta de entrada para a página porque apresenta o gesto mais sensível da obra sem isolar o restante da biblioteca.',
    ],
    supportLabel: 'Leitura de entrada',
    supportCopy:
      'O destaque inicial ajuda a situar o tom da página e o lugar da poesia dentro do conjunto.',
    primaryAction: {
      label: 'Comprar a obra',
    },
    secondaryAction: {
      label: 'Explorar outros títulos',
      href: '#biblioteca',
    },
    detailList: [
      'Edição publicada em 2024',
      'Linha poética',
      'Canal oficial em atualização',
    ],
  },
  booksSection: {
    eyebrow: 'Biblioteca',
    title: 'Títulos publicados e em desenvolvimento',
    intro:
      'Cada obra surge com autoria, linha editorial, descrição breve e estado de disponibilidade, sem promessas artificiais nem exageros sobre o que ainda está em desenvolvimento.',
    closing:
      'O eixo autoral mantém-se claro, enquanto os projetos convidados entram com crédito preciso.',
  },
  aboutAuthor: {
    eyebrow: 'Sobre o autor',
    title: 'Formação técnica, repertório humano e escrita própria.',
    paragraphs: [
      'Remízio Júnior constrói a sua obra a partir de uma trajetória em que ciência, docência, observação da vida e sensibilidade literária se reforçam mutuamente.',
      'Biólogo, ecólogo, professor, profissional de saúde e autor, reúne na escrita clareza de pensamento, base formativa e imaginação sem perder proximidade humana.',
    ],
    note:
      'Esta base não surge como exibição de currículo. Surge como origem de uma obra que atravessa conhecimento, poesia, infância e descoberta com unidade.',
    noteLabel: 'Base da escrita',
    image: {
      src: remizioJuniorFamilia,
      alt:
        'Remizio Junior com a família num retrato ao ar livre junto ao mar.',
      width: 1000,
      height: 1200,
      objectPosition: '50% 38%',
      kicker: 'Retrato autoral',
      captionLabel: 'Dimensão humana da página',
      caption:
        'O retrato aproxima o visitante da parte afetiva que também sustenta a escrita.',
    },
    credentialsIntro:
      'Áreas de atuação que ampliam repertório e ajudam a sustentar a unidade da obra.',
    credentials: [
      'Biólogo',
      'Ecólogo',
      'Professor',
      'Profissional de saúde',
      'Autor',
    ],
    themesLabel: 'Temas recorrentes',
    themesIntro:
      'Mesmo quando mudam o género, o leitor ou a forma de entrada, alguns eixos continuam a ligar os livros.',
    themesAriaLabel: 'Temas centrais da obra de Remizio Junior',
    themes: [
      'Conhecimento',
      'Sensibilidade',
      'Infância',
      'Natureza',
      'Imaginação',
      'Afeto',
      'Memória',
    ],
  },
  closing: {
    eyebrow: 'Explorar a biblioteca',
    title: 'Escolha por onde começar.',
    description:
      'A página reúne os livros centrais e os projetos convidados com autoria clara, contexto editorial e informações objetivas de circulação. Percorra os títulos ao seu ritmo e acompanhe os canais oficiais quando cada obra estiver disponível.',
    primaryAction: {
      label: 'Ver a biblioteca',
      href: '#biblioteca',
    },
    secondaryAction: {
      label: 'Voltar ao destaque',
      href: '#destaque',
    },
  },
  books,
  featuredBook,
}
