import Header from './_components/Header'
import Footer from './_components/Footer'

import { Sidebar } from '../packages/index'

import { sidebarData } from '../data/sidebarData'
import { user } from '../data/userData'

import Logo from '../public/modularix-logo.svg'
import BrandDark from '../public/modularix-brand-darkmode.svg'
import BrandLight from '../public/modularix-brand-lightmode.svg'
import Avatar from '../public/default-avatar.jpg'

import localFont from 'next/font/local'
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

const fantasyFont = localFont({
  src: [
    {
      path: '../public/fonts/Almendra-Regular.ttf',
    },
  ],
  variable: '--fantasy-font',
})
const appFont = localFont({
  src: [
    {
      path: '../public/fonts/NotoSans_SemiCondensed-Regular.ttf',
    },
  ],
  variable: '--app-font',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fantasyFont.variable} ${appFont.variable}`}>
      <body className="app-layout">
        <Header
          businessName="modularix"
          hasNavbar={true}
          hasSidebar={true}
          logo={Logo}
          brand={BrandDark}
          navbarItems={navbarItems}
          user={user}
          isMobile={false}
        />
        <div className="app-content">
          <Sidebar sidebarData={sidebarData} isMobile={false} />
          <main className="main-content">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  )
}
