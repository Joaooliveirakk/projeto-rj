export const routeAvailability = {
  live: 'live',
  planned: 'planned',
}

export const siteRoutes = {
  home: {
    key: 'home',
    title: 'Universo RJ',
    path: '/',
    availability: routeAvailability.live,
  },
  drRemizioJunior: {
    key: 'drRemizioJunior',
    title: 'Dr. Remízio Júnior',
    path: '/dr-remizio-junior',
    availability: routeAvailability.live,
  },
  autor: {
    key: 'autor',
    title: 'RJ Autor',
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
    path: '/rj-academy',
    availability: routeAvailability.live,
  },
}

export const homeAnchors = [
  {
    key: 'hero',
    label: 'Entrada Institucional',
    href: '/#hero',
  },
  {
    key: 'assinatura',
    label: 'Visão Central',
    href: '/#assinatura',
  },
  {
    key: 'frentes',
    label: 'Frentes do Ecossistema',
    href: '/#frentes',
  },
]

export const verticalRoutes = [
  siteRoutes.drRemizioJunior,
  siteRoutes.autor,
  siteRoutes.dermocosmetics,
  siteRoutes.rjAcademy,
]

export function isRouteLive(route) {
  return route.availability === routeAvailability.live
}
