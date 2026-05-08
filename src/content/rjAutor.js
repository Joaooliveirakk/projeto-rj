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
    lineLabel: 'Poética',
    lineTitle: 'Poesia do cotidiano e do afeto',
    lineMicrocopy: 'Linguagem para permanecer.',
    category: 'Poesia',
    authorDisplay: 'Remízio Júnior',
    authorType: 'Autor',
    relationshipToRJ: 'Núcleo autoral de RJ Autor',
    supportNote: '',
    featured: true,
    shortDescription:
      'Livro de poesia em que emoções, cotidiano, amor, família, liberdade e verdade interior se transformam em uma escrita sensível, íntima e memorável.',
    longDescription:
      'Em Palavras Cantadas, a escrita de Remízio Júnior se aproxima daquilo que permanece depois da leitura: o afeto, a memória, a liberdade interior e a verdade que amadurece em silêncio.',
    supportDescription:
      'Uma porta de entrada para a dimensão mais íntima e literária da obra.',
    credits: [],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em validação',
    coverStatusLabel: 'Capa em validação editorial',
    coverImage: palavrasCantadasCover,
    coverImageAlt:
      'Livro Palavras Cantadas em composição editorial frontal sobre mesa clara, com folhas de partitura e corações ao redor.',
    editorialImage: palavrasCantadasEditorial,
    editorialImageAlt:
      'Livro Palavras Cantadas em composição editorial horizontal com folhas de partitura e elementos em papel ao redor.',
  },
  {
    id: 'bioquimica-geral-e-basica',
    title: 'Bioquímica Geral e Básica',
    year: '2023',
    yearPending: false,
    editorialLine: 'academic',
    lineLabel: 'Acadêmica',
    lineTitle: 'Clareza para formar',
    lineMicrocopy: 'Clareza para formar.',
    category: 'Ciências da saúde e biológicas',
    authorDisplay: 'Remízio Júnior',
    authorType: 'Autor',
    relationshipToRJ: 'Núcleo autoral de RJ Autor',
    supportNote: '',
    featured: false,
    shortDescription:
      'Obra voltada à formação de estudantes das áreas da saúde e biológicas, construída para apresentar os fundamentos da bioquímica com clareza, objetividade e utilidade didática.',
    longDescription:
      'Livro técnico focado em apresentar os alicerces da bioquímica de forma objetiva e didática, aproximando conteúdos complexos de uma leitura clara e útil.',
    supportDescription:
      'Fundamentos estruturados para leitura clara e formativa.',
    credits: [],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em validação',
    coverStatusLabel: 'Capa em validação editorial',
    coverImage: bioquimicaGeralEBasicaCover,
    coverImageAlt:
      'Livro Bioquímica Geral e Básica em composição editorial frontal sobre mesa, com vidrarias e painéis científicos ao fundo.',
    editorialImage: bioquimicaGeralEBasicaEditorial,
    editorialImageAlt:
      'Livro Bioquímica Geral e Básica em composição editorial horizontal com fórmulas e estruturas moleculares ao redor.',
  },
  {
    id: 'um-dia-na-praia',
    title: 'Um Dia na Praia',
    year: 'Em definição',
    yearPending: true,
    editorialLine: 'children-nature',
    lineLabel: 'Infantil educativa',
    lineTitle: 'Natureza como descoberta',
    lineMicrocopy: 'Descobrir aprendendo.',
    category: 'Literatura infantil',
    authorDisplay: 'Remízio Júnior',
    authorType: 'Autor',
    relationshipToRJ: 'Núcleo autoral de RJ Autor',
    supportNote: '',
    featured: false,
    shortDescription:
      'Obra infantil que aproxima a criança da natureza e do oceano por meio de uma experiência lúdica de descoberta, curiosidade e educação ambiental.',
    longDescription:
      'Livro infantil voltado à descoberta do mundo natural, combinando aprendizagem, curiosidade e observação da natureza em uma narrativa acessível para diferentes momentos da infância.',
    supportDescription:
      'Natureza, oceano e curiosidade em uma leitura lúdica.',
    credits: ['Ilustrações de Ralph Prado'],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em validação',
    coverStatusLabel: 'Capa em validação editorial',
    coverImage: umDiaNaPraiaCover,
    coverImageAlt:
      'Livro Um Dia na Praia em composição editorial com ambientação marinha, corais coloridos e fundo submarino.',
    editorialImage: umDiaNaPraiaEditorial,
    editorialImageAlt:
      'Livro Um Dia na Praia em composição editorial horizontal com corais, areia clara e atmosfera submarina suave.',
  },
  {
    id: 'a-malta-da-quinta',
    title: 'A Malta da Quinta',
    year: 'Em definição',
    yearPending: true,
    editorialLine: 'children-imagination',
    lineLabel: 'Infantil afetiva e imaginativa',
    lineTitle: 'Afeto e imaginação em aventura',
    lineMicrocopy: 'Nova voz em família.',
    category: 'Literatura infantil',
    authorDisplay: 'Louise Lasneau',
    authorType: 'Autora mirim',
    relationshipToRJ: 'Presença especial do universo editorial da família',
    supportNote: 'Com apoio do pai, Remízio Júnior.',
    badge: 'Autora mirim',
    featured: false,
    shortDescription:
      'Obra da autora mirim Louise Lasneau, criada com o apoio do pai, Remízio Júnior. A narrativa valoriza aventura, imaginação, afeto e descoberta em uma atmosfera familiar.',
    longDescription:
      'A Malta da Quinta apresenta a voz de Louise Lasneau em uma narrativa infantil marcada por aventura, imaginação e vínculo afetivo. No universo RJ Autor, o livro entra como presença especial do ecossistema editorial da família, com Remízio Júnior em lugar de apoio e incentivo a essa criação.',
    supportDescription:
      'Uma nova voz infantil no universo editorial da família.',
    credits: ['Autoria de Louise Lasneau', 'Com apoio de Remízio Júnior'],
    purchaseLinks: [],
    purchaseStatusLabel: 'Canal oficial em validação',
    coverStatusLabel: 'Capa em validação editorial',
    coverImage: aMaltaDaQuintaCover,
    coverImageAlt:
      'Livro A Malta da Quinta em composição editorial com cerca rural, flores e atmosfera campestre afetiva.',
    editorialImage: aMaltaDaQuintaEditorial,
    editorialImageAlt:
      'Livro A Malta da Quinta em composição editorial horizontal com cerca, feno e elementos campestres suaves ao redor.',
  },
]

const featuredBook = books.find((book) => book.featured)

export const rjAutorContent = {
  hero: {
    eyebrow: 'RJ Autor',
    headline:
      'Uma assinatura autoral entre conhecimento, sensibilidade e imaginação.',
    subheadline:
      'Remízio Júnior organiza aqui o centro de sua escrita entre ciência, poesia, infância e natureza, em um universo editorial que forma, toca e permanece. Suas obras convivem com presenças especiais apresentadas com autoria clara e curadoria consistente.',
    primaryAction: {
      label: 'Explorar as obras',
      href: '#biblioteca',
    },
    secondaryAction: {
      label: 'Ver obra em destaque',
      href: '#destaque',
    },
    tertiaryAction: {
      label: 'Conhecer o autor',
      href: '#autor',
    },
    microcopy:
      'Quatro linhas editoriais. Um universo central de formação, sensibilidade e descoberta.',
    supportPanel: {
      kicker: 'Identidade autoral',
      title: 'Uma obra diversa, guiada por uma origem coerente.',
      body:
        'Entre formação, observação da vida e sensibilidade, a escrita de Remízio Júnior atravessa ciência, poesia, infância e imaginação sem perder unidade.',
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
    asideLabel: 'Biblioteca editorial contemporânea',
    asideBody:
      'Capas, linhas editoriais, obras centrais e presenças especiais convivem aqui com crédito preciso, atmosfera de leitura e coerência curatorial.',
  },
  editorialLines: {
    eyebrow: 'Linhas da obra',
    title: 'Linhas da obra e do universo editorial.',
    intro:
      'Quatro frentes organizam a escrita de Remízio Júnior e suas extensões afetivas dentro do universo editorial RJ, sem perder clareza sobre autoria e o papel de cada título.',
    items: books.map((book) => ({
      id: book.editorialLine,
      lineLabel: book.lineLabel,
      title: book.lineTitle,
      description:
        book.editorialLine === 'academic'
          ? 'Fundamentos da bioquímica apresentados com objetividade, rigor e vocação formativa.'
          : book.editorialLine === 'poetry'
            ? 'Poesia guiada por afetos, cotidiano, liberdade, família e verdade interior.'
            : book.editorialLine === 'children-nature'
              ? 'Leitura infantil que aproxima descoberta, natureza e educação ambiental com leveza.'
              : 'Presença especial com autoria de Louise Lasneau e apoio de Remízio Júnior, guiada por aventura, imaginação e descoberta compartilhada.',
      microcopy: book.lineMicrocopy,
    })),
    closing:
      'Entradas diferentes, uma curadoria editorial coerente.',
  },
  featuredSection: {
    eyebrow: 'Obra em destaque',
    title: featuredBook.title,
    intro:
      'Palavras Cantadas surge como porta de entrada para a dimensão mais íntima e literária do universo autoral.',
    paragraphs: [
      featuredBook.longDescription,
      'A obra reúne afetos, memória e presença em uma leitura que aproxima o visitante do conjunto da produção sem reduzir a página a um único gênero.',
    ],
    supportLabel: 'Destaque inicial aprovado',
    supportCopy:
      'Palavras Cantadas ocupa o destaque inaugural da vertical por equilibrar atmosfera editorial, calor humano e força literária.',
    primaryAction: {
      label: 'Comprar obra em destaque',
    },
    secondaryAction: {
      label: 'Explorar obras publicadas',
      href: '#biblioteca',
    },
    detailList: [
      'Livro publicado em 2024',
      'Linha poética',
      'Canal oficial ainda em validação',
    ],
  },
  booksSection: {
    eyebrow: 'Biblioteca do universo editorial',
    title: 'Obras e presenças publicadas',
    intro:
      'Cada título aparece com autoria clara, linha editorial, descrição breve e disponibilidade apresentada com honestidade nos canais oficiais validados.',
    closing:
      'O eixo autoral de Remízio permanece claro, enquanto presenças especiais ampliam o universo editorial sem ruído.',
  },
  aboutAuthor: {
    eyebrow: 'Sobre o autor',
    title: 'Repertório amplo, presença humana e voz autoral.',
    paragraphs: [
      'Remízio Júnior constrói sua obra a partir de uma trajetória em que ciência, formação, observação da vida e sensibilidade literária se fortalecem mutuamente.',
      'Biólogo, ecólogo, professor, profissional de saúde e autor, reúne na escrita clareza de pensamento, densidade formativa e imaginação com presença humana.',
    ],
    note:
      'Essa base não aparece como currículo, mas como origem de uma obra que transita entre conhecimento, poesia, infância e descoberta, abrindo espaço também para família, vínculos e novas vozes com autoria sempre precisa.',
    noteLabel: 'Origem da obra',
    image: {
      src: remizioJuniorFamilia,
      alt:
        'Remízio Júnior com a família em retrato ao ar livre à beira-mar, transmitindo proximidade, afeto e presença.',
      width: 1000,
      height: 1200,
      objectPosition: '50% 38%',
      kicker: 'Retrato autoral',
      captionLabel: 'Presença que também sustenta a escrita',
      caption:
        'A imagem aproxima o visitante da dimensão humana que atravessa este universo editorial: repertório, afeto, imaginação e permanência em equilíbrio.',
    },
    credentialsIntro:
      'Campos de atuação que ampliam o repertório e ajudam a sustentar a unidade da obra.',
    credentials: [
      'Biólogo',
      'Ecólogo',
      'Professor',
      'Profissional de saúde',
      'Autor',
    ],
    themesLabel: 'Temas que atravessam a escrita',
    themesIntro:
      'Mesmo quando mudam o gênero, a idade do leitor ou a forma de entrada, alguns eixos seguem costurando a obra com unidade.',
    themesAriaLabel: 'Temas centrais do universo editorial de Remízio Júnior',
    themes: [
      'Conhecimento',
      'Sensibilidade',
      'Infância',
      'Natureza',
      'Imaginação',
      'Afeto',
      'Permanência',
    ],
  },
  closing: {
    eyebrow: 'Explorar e adquirir',
    title: 'Escolha a obra que mais conversa com o seu momento.',
    description:
      'A biblioteca concentra as obras centrais e as presenças especiais deste universo editorial com autoria clara e sem promessas artificiais. Explore os títulos publicados, acompanhe os canais oficiais validados e siga essa leitura no seu próprio ritmo.',
    primaryAction: {
      label: 'Explorar obras publicadas',
      href: '#biblioteca',
    },
    secondaryAction: {
      label: 'Rever obra em destaque',
      href: '#destaque',
    },
  },
  books,
  featuredBook,
}
