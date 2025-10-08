import Header from './_components/Header'

import { i_SidebarData } from './_components/Sidebar'

import Logo from '../public/modularix-logo.svg'
import BrandDark from '../public/modularix-brand-darkmode.svg'
import BrandLight from '../public/modularix-brand-lightmode.svg'
import Avatar from '../public/default-avatar.jpg'
import './globals.scss'

export const metadata = {
  title: 'Modularix',
  icons: {
    icon: [{ url: '/favicon.ico' }, { url: '/icon.ico' }],
  },
}

const navbarItems = [
  { id: 'home', label: 'Home', url: '/' },
  { id: 'about', label: 'About', url: '/about' },
  { id: 'contact', label: 'Contact', url: '/contact' },
]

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
        badge: '5',
      },
      { icon: Logo, id: 'tasks', label: 'Tasks', url: '/tasks', badge: '3' },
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
        badge: '12',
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
      badge: '0',
    },
    {
      icon: Logo,
      id: 'notifications',
      label: 'Notifications',
      url: '/notifications',
      badge: '12',
    },
  ],
}

const user = {
  username: 'AReallydumbusername',
  avatar: Avatar,
  url: '/my-account',
}

const sidebarData: i_SidebarData = {
  header: {
    logo: BrandDark,
  },
  content: sidebarSections,
  footer: {
    settings: sidebarSettings,
    user,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <Header
          // businessName="Modularix"
          hasNavbar={true}
          hasSidebar={true}
          logo={Logo}
          brand={BrandDark}
          navbarItems={navbarItems}
          sidebarData={sidebarData}
          user={user}
          // isMobile={true}
        />
        {children}
      </body>
    </html>
  )
}
