import drPhoto from '../../assets/images/dr1.png'
import authorTexture from '../../assets/images/autor.png'
import dermoPhoto from '../../assets/images/fotodermo.jpeg'
import academyTexture from '../../assets/images/hero_bg_abstract.png'
import founderPhoto from '../../assets/images/rj-autor/remizio-junior-familia.jpeg'
import { siteRoutes } from '../config/routes'

export const hubHeroContent = {
  badge: 'Ecossistema RJ',
  headlineStart: 'Uma estrutura de cuidado, conhecimento e estética',
  headlineEmphasis: 'sob a assinatura de Remízio Júnior.',
  subheadline:
    'A entrada institucional do universo RJ, onde frentes distintas se organizam sob a mesma assinatura com clareza, unidade e presença de marca.',
  primaryAction: {
    label: 'Explorar o ecossistema',
    href: '#assinatura',
  },
}

export const aboutFounderContent = {
  label: 'Quem assina o ecossistema',
  headlineStart: 'Médico, professor, escritor',
  headlineEmphasis: 'e pai.',
  body: 'Remízio Júnior construiu sua trajetória sobre camadas que raramente coexistem com tanta coerência. Da sala de aula à clínica, do consultório às páginas dos livros, cada frente do ecossistema RJ nasce de uma mesma raiz: o compromisso com o conhecimento, o cuidado com o outro e a busca por excelência sem perder a humanidade.',
  image: founderPhoto,
  imageAlt: 'Remízio Júnior',
  roles: [
    { icon: 'stethoscope', label: 'Médico Esteta' },
    { icon: 'school', label: 'Professor' },
    { icon: 'menu_book', label: 'Escritor' },
    { icon: 'favorite', label: 'Pai' },
  ],
}

export const institutionalBlockContent = {
  label: 'Visão Central',
  headlineStart: 'A assinatura que',
  headlineEmphasis: 'organiza o ecossistema',
  subheadline:
    'Remízio Júnior conecta as frentes da marca por uma visão de cuidado, construção e critério.',
  body:
    'Mais do que uma presença pessoal, sua assinatura atua como eixo de unidade entre experiência clínica, conteúdo autoral e futuras extensões da marca. Tudo parte da mesma premissa: elegância com clareza, profundidade com controle e alto padrão em cada ponto de contato.',
  ornamentLabel: 'RJ',
}

export const hubPillarsIntro = {
  titleStart: 'Frentes que compõem',
  titleEmphasis: 'o universo RJ',
  description:
    'Cada frente aprofunda uma dimensão da marca com identidade própria, continuidade de linguagem e o mesmo padrão de cuidado.',
}

export const hubPillars = [
  {
    label: 'Frente Clínica',
    title: 'Dr. Remízio Júnior',
    desc: 'Harmonização facial e estética com uma abordagem guiada por técnica, naturalidade e leitura individualizada.',
    route: siteRoutes.drRemizioJunior,
    image: drPhoto,
    alt: 'Dr. Remízio Júnior, frente clínica do Universo RJ',
  },
  {
    label: 'Frente Educacional',
    title: 'RJ Academy',
    desc: 'Um espaço de formação, conteúdo e transmissão do conhecimento com o mesmo padrão de cuidado e rigor que orienta todas as frentes do ecossistema.',
    route: siteRoutes.rjAcademy,
    image: academyTexture,
    alt: 'RJ Academy, frente educacional do Universo RJ',
  },
  {
    label: 'Frente Dermocosmética',
    title: 'RJ Dermocosmetics',
    desc: 'A extensão do cuidado em produtos pensados para a rotina, a constância e a experiência de uso com critério e sofisticação.',
    route: siteRoutes.dermocosmetics,
    image: dermoPhoto,
    alt: 'RJ Dermocosmetics, frente dermocosmética do Universo RJ',
  },
  {
    label: 'Frente Autoral',
    title: 'RJ Autor',
    desc: 'O universo editorial de Remízio Júnior, reunindo conhecimento, sensibilidade, infância e imaginação em obras com identidade própria.',
    route: siteRoutes.autor,
    image: authorTexture,
    alt: 'RJ Autor, textura editorial do Universo RJ',
  },
]

export const hubClosingContent = {
  label: 'Fechamento Institucional',
  headlineStart: 'Uma estrutura de marca',
  headlineEmphasis: 'feita para permanecer.',
  description:
    'O ecossistema RJ nasce para conectar frentes com coerência, cuidado e clareza institucional. Da entrada do hub às páginas internas, cada percurso foi pensado para preservar continuidade e alto padrão.',
  primaryAction: {
    label: 'Ver as frentes do ecossistema',
    href: '#frentes',
    ariaLabel: 'Ver as frentes do ecossistema RJ',
  },
}
