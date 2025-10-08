import type { i_SidebarData } from '../packages/index'

import { user } from './userData'

import BrandDark from '../assets/modularix-brand-darkmode.svg'
import Logo from '@/assets/modularix-logo.svg'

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

export const sidebarData: i_SidebarData = {
  header: {
    logo: Logo,
  },
  content: sidebarSections,
}
