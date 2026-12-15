export type NavItem = {
  label: string
  path: string
  adminOnly?: boolean
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/' },
  { label: 'WODs', path: '/wods' },
  { label: 'Horários', path: '/schedule' },
  { label: 'Aulas', path: '/sessions' },
  { label: 'Clientes', path: '/members', adminOnly: true },
  { label: 'Coaches', path: '/coaches', adminOnly: true },
  { label: 'Check-ins', path: '/check-ins' },
  { label: 'Ajustes', path: '/settings' },
]

export const navFor = (isAdmin: boolean) =>
  NAV_ITEMS.filter((item) => isAdmin || !item.adminOnly)
