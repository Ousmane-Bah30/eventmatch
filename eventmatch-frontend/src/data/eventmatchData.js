export const userNavLinks = [
  { label: 'Accueil', path: '/utilisateur', end: true },
  { label: 'Mes réservations', path: '/utilisateur/reservations' },
  { label: 'Recommandations', path: '/utilisateur/recommandations' },
];

export const organizerSidebarItems = [
  { label: 'Tableau de bord', icon: 'dashboard', path: '/organisateur', end: true },
  { label: 'Mes événements', icon: 'plusCalendar', path: '/organisateur/evenements' },
  { label: 'Participants', icon: 'users', path: '/organisateur/participants' },
  { label: 'Réservations', icon: 'ticket', path: '/organisateur/reservations' },
  { id: 'sep-1', type: 'separator' },
  { label: 'Statistiques', icon: 'chart', path: '/organisateur/statistiques' },
  { label: 'Paramètres', icon: 'settings', path: '/organisateur/parametres' },
];

export const adminSidebarItems = [
  { label: 'Vue globale', icon: 'dashboard', path: '/admin', end: true },
  { label: 'Utilisateurs', icon: 'users', path: '/admin/utilisateurs' },
  { label: 'Organisateurs', icon: 'building', path: '/admin/organisateurs' },
  { label: 'Administrateurs', icon: 'shield', path: '/admin/administrateurs' },
  { label: 'Événements', icon: 'calendar', path: '/admin/evenements' },
  { label: 'Catégories', icon: 'tag', path: '/admin/categories' },
  { id: 'sep-1', type: 'separator' },
  { label: 'Statistiques', icon: 'pie', path: '/admin/statistiques' },
  { label: 'Alertes', icon: 'bell', path: '/admin/alertes' },
  { label: 'Paramètres', icon: 'settings', path: '/admin/parametres' },
];

export const toneOptions = [
  { value: 'blue', label: 'Bleu' },
  { value: 'green', label: 'Vert' },
  { value: 'purple', label: 'Violet' },
  { value: 'amber', label: 'Ambre' },
  { value: 'red', label: 'Rouge' },
];

export const iconOptions = [
  { value: 'tag', label: 'Étiquette' },
  { value: 'school', label: 'École' },
  { value: 'music', label: 'Note musicale' },
  { value: 'mic', label: 'Micro' },
  { value: 'palette', label: 'Palette' },
  { value: 'trophy', label: 'Trophée' },
];
