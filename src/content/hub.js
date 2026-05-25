import drPhoto from '../../assets/images/dr1.png'
import authorTexture from '../../assets/images/autor.png'
import dermoPhoto from '../../assets/images/fotodermo.jpeg'
import academyTexture from '../../assets/images/hero_bg_abstract.png'
import founderPhoto from '../../assets/images/rj-autor/remizio-junior-familia.jpeg'
import { siteRoutes } from '../config/routes'

export const hubHeroContent = {
  badge: 'Hub RJ',
  headlineStart: 'Cuidado facial, formação',
  headlineEmphasis: 'e experiência clínica.',
  subheadline:
    'O trabalho de Remízio Júnior em um só lugar. Um ponto de entrada para pacientes, alunos e profissionais conhecerem sua atuação na estética facial, do atendimento clínico ao ensino e aos conteúdos autorais.',
  primaryAction: {
    label: 'Explorar as frentes de atuação',
    href: '#frentes',
  },
}

export const aboutFounderContent = {
  label: 'Sobre Remízio Júnior',
  headlineStart: 'Clínica, ensino e estética facial',
  headlineEmphasis: 'na mesma trajetória.',
  body:
    'Remízio Júnior atua unindo prática clínica, formação profissional e produção de conteúdo. Seu trabalho passa pelo atendimento de pacientes, pela educação de profissionais e pela construção de uma visão mais criteriosa sobre estética facial.',
  image: founderPhoto,
  imageAlt: 'Remízio Júnior',
  roles: [
    { icon: 'stethoscope', label: 'Atendimento clínico' },
    { icon: 'school', label: 'Estética facial' },
    { icon: 'menu_book', label: 'Ensino' },
    { icon: 'favorite', label: 'Conteúdo' },
  ],
}

export const institutionalBlockContent = {
  label: 'Visão sobre estética facial',
  headlineStart: 'Menos exagero.',
  headlineEmphasis: 'Mais critério, técnica e naturalidade.',
  subheadline: 'Uma forma de pensar a estética facial com responsabilidade.',
  body:
    'A estética facial exige leitura, escuta e planejamento. Por isso, o trabalho de Remízio Júnior conecta atendimento, ensino e conteúdo a partir de uma mesma base: entender cada rosto antes de propor qualquer intervenção.',
  ornamentLabel: 'RJ',
}

export const hubPillarsIntro = {
  titleStart: 'Conheça as frentes',
  titleEmphasis: 'de atuação',
  description:
    'O hub organiza os caminhos principais do trabalho de Remízio Júnior. Aqui você pode conhecer a clínica, a formação profissional, os conteúdos autorais e os projetos que ampliam essa atuação.',
}

export const hubPillars = [
  {
    label: 'Atendimento clínico',
    title: 'Dr. Remízio Júnior',
    desc:
      'Para pacientes que buscam avaliação, planejamento e procedimentos em estética facial com técnica, responsabilidade e naturalidade.',
    route: siteRoutes.drRemizioJunior,
    image: drPhoto,
    alt: 'Dr. Remízio Júnior, frente clínica do Hub RJ',
  },
  {
    label: 'Formação profissional',
    title: 'RJ Academy',
    desc:
      'Para profissionais que querem aprofundar repertório, técnica e prática clínica com ensino aplicado à realidade da estética facial.',
    route: siteRoutes.rjAcademy,
    image: academyTexture,
    alt: 'RJ Academy, frente educacional do Hub RJ',
  },
  {
    label: 'Projeto em desenvolvimento',
    title: 'RJ Dermocosmetics',
    desc:
      'Uma frente em desenvolvimento voltada ao cuidado contínuo, conectando rotina, orientação e experiência com mais consistência.',
    route: siteRoutes.dermocosmetics,
    image: dermoPhoto,
    alt: 'RJ Dermocosmetics, projeto em desenvolvimento do Hub RJ',
  },
  {
    label: 'Conteúdo e visão autoral',
    title: 'RJ Autor',
    desc:
      'Para quem chegou pelo conteúdo e quer conhecer a visão, os projetos autorais e os temas que atravessam a trajetória de Remízio Júnior.',
    route: siteRoutes.autor,
    image: authorTexture,
    alt: 'RJ Autor, frente autoral do Hub RJ',
  },
]

export const hubClosingContent = {
  label: 'Próximo passo',
  headlineStart: 'Um ponto de partida',
  headlineEmphasis: 'para pacientes, alunos e profissionais.',
  description:
    'Este hub reúne as principais frentes de atuação de Remízio Júnior: clínica, formação, conteúdos e projetos autorais. Escolha por onde quer começar e conheça melhor cada caminho.',
  primaryAction: {
    label: 'Ver frentes de atuação',
    href: '#frentes',
    ariaLabel: 'Ver as frentes de atuação de Remízio Júnior',
  },
}
