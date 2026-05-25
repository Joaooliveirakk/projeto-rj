import logoMark from '../../assets/images/logobranca.png'
import { homeAnchors, verticalRoutes } from './routes'

export const WHATSAPP_NUMBER = '351914676471'

export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const whatsappMessages = {
  heroSchedule:
    'Olá, vim pelo site do Dr. Remízio Júnior e gostaria de agendar uma avaliação para procedimentos estéticos faciais.',
  aboutAssessment:
    'Olá, vim pela página do Dr. Remízio Júnior e gostaria de conversar sobre uma avaliação para entender qual procedimento facial faz mais sentido para mim.',
  closingInfo:
    'Olá, vim pelo site do Dr. Remízio Júnior e gostaria de receber mais informações sobre o atendimento e a melhor abordagem para o meu caso.',
}

export const brandConfig = {
  name: 'Universo RJ',
  legalName: 'RJ Ecossistema Digital',
  copyrightYear: '2026',
  logo: logoMark,
  logoAlt: 'RJ | Remízio Júnior',
  footerTagline:
    'Atendimento clínico, formação profissional e conteúdo autoral conectados pela atuação de Remízio Júnior.',
  copyrightSuffix: 'Todos os direitos da marca reservados. Desenvolvido por',
  developerLogo: '/ato-lockup-horizontal.svg',
  developerLogoAlt: 'ATO Sistemas em Movimento',
}

export const contactLinks = {
  whatsappClinic: {
    label: 'Agendar consulta pelo WhatsApp',
    ariaLabel: 'Agendar consulta pelo WhatsApp',
  },
  instagram: {
    href: 'https://www.instagram.com/dr.remiziojunior/',
    label: 'Acompanhar no Instagram',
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
    title: 'A Marca',
    links: homeAnchors.map((anchor) => ({
      key: anchor.key,
      label: anchor.label,
      href: anchor.href,
      available: true,
    })),
  },
  {
    title: 'As Verticais',
    links: verticalRoutes.map((route) => ({
      key: route.key,
      label: route.title,
      href: route.path,
      available: route.availability === 'live',
      availabilityLabel: route.availabilityLabel,
    })),
  },
]
