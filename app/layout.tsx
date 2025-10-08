import Header from './_components/Header'

import { Sidebar } from '../packages/index'

import { sidebarData } from '../data/sidebarData'
import { user } from '../data/userData'

import Logo from '../public/modularix-logo.svg'
import BrandDark from '../public/modularix-brand-darkmode.svg'
import BrandLight from '../public/modularix-brand-lightmode.svg'
import Avatar from '../public/default-avatar.jpg'
import '../styles/_globals.scss'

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
          // hasSidebar={true}
          logo={Logo}
          brand={BrandDark}
          navbarItems={navbarItems}
          // sidebarData={sidebarData}
          user={user}
          // isMobile={true}
        />
        <Sidebar sidebarData={sidebarData} isMobile={false} />
        {children}
      </body>
    </html>
  )
}
