import drPhoto from '../../assets/images/dr1.png'
import authorTexture from '../../assets/images/autor.png'
import dermoPhoto from '../../assets/images/fotodermo.jpeg'
import academyTexture from '../../assets/images/hero_bg_abstract.png'
import founderPhoto from '../../assets/images/rj-autor/remizio-junior-familia.jpeg'
import { siteRoutes } from '../config/routes'

export const hubHeroContent = {
  badge: 'Universo RJ',
  headlineStart: 'Cuidado facial, formação',
  headlineEmphasis: 'e experiência clínica.',
  subheadline:
    'O trabalho de Remízio Júnior reunido num só lugar. Um ponto de entrada para pacientes, formandos e profissionais conhecerem a sua atuação na estética facial, do acompanhamento clínico ao ensino e aos conteúdos autorais.',
  primaryAction: {
    label: 'Explorar as áreas de atuação',
    href: '#frentes',
  },
}

export const aboutFounderContent = {
  label: 'Sobre Remízio Júnior',
  headlineStart: 'Clínica, ensino e estética facial',
  headlineEmphasis: 'no mesmo percurso.',
  body:
    'Remízio Júnior conjuga prática clínica, formação profissional e produção de conteúdos. O seu trabalho passa pelo acompanhamento de pacientes, pela formação de profissionais e pela construção de uma visão mais criteriosa sobre estética facial.',
  image: founderPhoto,
  imageAlt: 'Remízio Júnior',
  roles: [
    { icon: 'stethoscope', label: 'Acompanhamento clínico' },
    { icon: 'school', label: 'Estética facial' },
    { icon: 'menu_book', label: 'Ensino' },
    { icon: 'favorite', label: 'Conteúdos' },
  ],
}

export const institutionalBlockContent = {
  label: 'Visão sobre estética facial',
  headlineStart: 'Menos exagero.',
  headlineEmphasis: 'Mais critério, técnica e naturalidade.',
  subheadline: 'Uma forma responsável de pensar a estética facial.',
  body:
    'A estética facial exige leitura, escuta e planeamento. Por isso, o trabalho de Remízio Júnior liga acompanhamento, ensino e conteúdo a partir da mesma base: compreender cada rosto antes de propor qualquer intervenção.',
  ornamentLabel: 'RJ',
}

export const hubPillarsIntro = {
  titleStart: 'Conheça as áreas',
  titleEmphasis: 'de atuação',
  description:
    'Este espaço organiza os principais caminhos do trabalho de Remízio Júnior. Aqui pode conhecer a clínica, a formação profissional, os conteúdos autorais e os projetos que alargam esta atuação.',
}

export const hubPillars = [
  {
    label: 'Acompanhamento clínico',
    title: 'Dr. Remízio Júnior',
    desc:
      'Para pacientes que procuram avaliação, planeamento e procedimentos de estética facial com técnica, responsabilidade e naturalidade.',
    route: siteRoutes.drRemizioJunior,
    image: drPhoto,
    alt: 'Dr. Remízio Júnior, área clínica do Universo RJ',
  },
  {
    label: 'Formação profissional',
    title: 'RJ Academy',
    desc:
      'Para profissionais que pretendem aprofundar repertório, técnica e prática clínica com formação aplicada à realidade da estética facial.',
    route: siteRoutes.rjAcademy,
    image: academyTexture,
    alt: 'RJ Academy, área formativa do Universo RJ',
  },
  {
    label: 'Projeto em desenvolvimento',
    title: 'RJ Dermocosmetics',
    desc:
      'Uma área em desenvolvimento dedicada ao cuidado continuado, articulando rotina, orientação e experiência com maior consistência.',
    route: siteRoutes.dermocosmetics,
    image: dermoPhoto,
    alt: 'RJ Dermocosmetics, projeto em desenvolvimento do Universo RJ',
  },
  {
    label: 'Conteúdo e visão autoral',
    title: 'RJ Autor',
    desc:
      'Para quem chegou pelos conteúdos e quer conhecer a visão, os projetos autorais e os temas que atravessam o percurso de Remízio Júnior.',
    route: siteRoutes.autor,
    image: authorTexture,
    alt: 'RJ Autor, área autoral do Universo RJ',
  },
]

export const hubClosingContent = {
  label: 'Próximo passo',
  headlineStart: 'Um ponto de partida',
  headlineEmphasis: 'para pacientes, formandos e profissionais.',
  description:
    'Este espaço reúne as principais áreas de atuação de Remízio Júnior: clínica, formação, conteúdos e projetos autorais. Escolha por onde pretende começar e conheça melhor cada caminho.',
  primaryAction: {
    label: 'Ver áreas de atuação',
    href: '#frentes',
    ariaLabel: 'Ver as áreas de atuação de Remízio Júnior',
  },
}
