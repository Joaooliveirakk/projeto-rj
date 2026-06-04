import logoMark from '../../assets/images/logobranca.png'
import { homeAnchors, verticalRoutes } from './routes'

export const WHATSAPP_NUMBER = '351914676471'

export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const whatsappMessages = {
  heroSchedule:
    'Olá, cheguei ao site do Dr. Remízio Júnior e gostava de marcar uma consulta de avaliação para procedimentos de estética facial.',
  aboutAssessment:
    'Olá, cheguei à página do Dr. Remízio Júnior e gostava de falar sobre uma consulta de avaliação para perceber qual a abordagem facial mais adequada ao meu caso.',
  closingInfo:
    'Olá, cheguei ao site do Dr. Remízio Júnior e gostava de receber mais informações sobre o acompanhamento clínico e sobre a abordagem mais adequada ao meu caso.',
}

export const brandConfig = {
  name: 'Universo RJ',
  legalName: 'RJ Ecossistema Digital',
  copyrightYear: '2026',
  logo: logoMark,
  logoAlt: 'RJ | Remízio Júnior',
  footerTagline:
    'Acompanhamento clínico, formação profissional e conteúdo autoral unidos pela atuação de Remízio Júnior.',
  copyrightSuffix: 'Todos os direitos da marca reservados. Desenvolvido por',
  developerLogo: '/ato-lockup-horizontal.svg',
  developerLogoAlt: 'ATO Sistemas em Movimento',
}

export const contactLinks = {
  whatsappClinic: {
    label: 'Marcar consulta via WhatsApp',
    ariaLabel: 'Marcar consulta via WhatsApp',
  },
  instagram: {
    href: 'https://www.instagram.com/dr.remiziojunior/',
    label: 'Seguir no Instagram',
    ariaLabel: 'Instagram de Remízio Júnior',
  },
}

export const chromeConfig = {
  signature: 'Universo RJ',
  patientArea: {
    label: 'Área do paciente',
    status: 'Em breve',
  },
}

export const footerSections = [
  {
    title: 'A marca',
    links: homeAnchors.map((anchor) => ({
      key: anchor.key,
      label: anchor.label,
      href: anchor.href,
      available: true,
    })),
  },
  {
    title: 'As verticais',
    links: verticalRoutes.map((route) => ({
      key: route.key,
      label: route.title,
      href: route.path,
      available: route.availability === 'live',
      availabilityLabel: route.availabilityLabel,
    })),
  },
]
