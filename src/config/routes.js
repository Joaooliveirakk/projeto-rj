export const routeAvailability = {
  live: 'live',
  planned: 'planned',
}

export const siteRoutes = {
  home: {
    key: 'home',
    title: 'Universo RJ',
    navLabel: 'Início',
    path: '/',
    availability: routeAvailability.live,
  },
  drRemizioJunior: {
    key: 'drRemizioJunior',
    title: 'Dr. Remízio Júnior',
    navLabel: 'Clínica',
    path: '/dr-remizio-junior',
    availability: routeAvailability.live,
  },
  autor: {
    key: 'autor',
    title: 'RJ Autor',
    navLabel: 'Autor',
    path: '/dr-remizio-junior/autor',
    availability: routeAvailability.live,
  },
  dermocosmetics: {
    key: 'dermocosmetics',
    title: 'RJ Dermocosmetics',
    path: '/dermocosmetics',
    availability: routeAvailability.planned,
    availabilityLabel: 'Em breve',
  },
  rjAcademy: {
    key: 'rjAcademy',
    title: 'RJ Academy',
    navLabel: 'Academy',
    path: '/rj-academy',
    availability: routeAvailability.live,
  },
}

export const homeAnchors = [
  {
    key: 'hero',
    label: 'Início',
    href: '/#hero',
  },
  {
    key: 'assinatura',
    label: 'Visão sobre estética',
    href: '/#assinatura',
  },
  {
    key: 'frentes',
    label: 'Frentes de atuação',
    href: '/#frentes',
  },
]

export const verticalRoutes = [
  siteRoutes.drRemizioJunior,
  siteRoutes.autor,
  siteRoutes.dermocosmetics,
  siteRoutes.rjAcademy,
]

export const primaryNavRoutes = [
  siteRoutes.home,
  siteRoutes.drRemizioJunior,
  siteRoutes.rjAcademy,
  siteRoutes.autor,
]

export function isRouteLive(route) {
  return route.availability === routeAvailability.live
}
