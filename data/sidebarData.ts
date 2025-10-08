import type { SidebarDataProps } from '../packages/index'

import { user } from './userData'

import Logo from '../assets/modularix-logo.svg'
import BrandDark from '../assets/modularix-brand-darkmode.svg'

const sidebarSections = [
  {
    sectionContents: [
      {
        icon: Logo,
        id: 'dashboard',
        label: 'Dashboard',
        url: '/dashboard',
      },
      {
        icon: Logo,
        id: 'messages',
        label: 'Messages',
        url: '/messages',
      },
      { icon: Logo, id: 'tasks', label: 'Tasks', url: '/tasks' },
    ],
  },
  {
    sectionContents: [
      {
        icon: Logo,
        id: 'inventory-management',
        label: 'Inventory Management',
        url: '/inventory-management',
      },
      {
        icon: Logo,
        id: 'employee-management',
        label: 'Employee management',
        url: '/employee-management',
      },
    ],
  },
]
const sidebarSettings = {
  sectionContents: [
    {
      icon: Logo,
      id: 'settings',
      label: 'Settings',
      url: '/settings',
    },
  ],
}

export const sidebarData: SidebarDataProps = {
  header: {
    logo: BrandDark,
  },
  content: sidebarSections,
  footer: {
    settings: sidebarSettings,
    user,
  },
}
