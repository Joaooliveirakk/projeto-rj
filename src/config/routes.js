export const routeAvailability = {
  live: 'live',
  planned: 'planned',
}

export const siteRoutes = {
  home: {
    key: 'home',
    title: 'Universo RJ',
    navLabel: 'Início',
    path: '/universo',
    availability: routeAvailability.live,
  },
  drRemizioJunior: {
    key: 'drRemizioJunior',
    title: 'Dr. Remízio Júnior',
    navLabel: 'Clínica',
    path: '/',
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
    navLabel: 'RJ Academy',
    path: '/rj-academy',
    availability: routeAvailability.planned,
    availabilityLabel: 'Em breve',
  },
}

export const homeAnchors = [
  {
    key: 'hero',
    label: 'Início',
    href: '/universo#hero',
  },
  {
    key: 'assinatura',
    label: 'Visão sobre estética',
    href: '/universo#assinatura',
  },
  {
    key: 'frentes',
    label: 'Áreas de atuação',
    href: '/universo#frentes',
  },
]

export const verticalRoutes = [
  siteRoutes.drRemizioJunior,
  siteRoutes.autor,
  siteRoutes.dermocosmetics,
  siteRoutes.rjAcademy,
  siteRoutes.home,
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
