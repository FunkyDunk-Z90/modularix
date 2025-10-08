'use client'

import { useEffect, useState } from 'react'
import Image, { StaticImageData } from 'next/image'

import SidebarLight from '../../public/sidebar-light.svg'
import SidebarDark from '../../public/sidebar-dark.svg'

import Sidebar, { i_SidebarData } from './Sidebar'

interface i_Link {
  id: string
  label: string
  url: string
}

interface i_User {
  avatar: StaticImageData
  username: string
  url: string
}

interface i_headerProps {
  logo: StaticImageData
  brand?: StaticImageData
  businessName?: string
  hasNavbar: boolean
  // hasSidebar: boolean
  navbarItems: i_Link[]
  // sidebarData: i_SidebarData
  //   isMobile: boolean
  user?: i_User
}

function Header({
  businessName,
  logo,
  brand,
  hasNavbar,
  // hasSidebar,
  navbarItems,
  // sidebarData,
  //   isMobile,
  user,
}: i_headerProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  const CompanyIcon = () => {
    if ((brand && !isMobile) || (brand && !isCollapsed)) {
      return (
        <Image
          src={brand}
          alt={`${businessName}'s brand name`}
          className="img brand"
          priority={true}
        />
      )
    } else {
      return (
        <Image
          src={logo}
          alt={`${businessName}'s logo`}
          className="img logo"
          priority={true}
        />
      )
    }
  }

  return (
    <section className="wrapper-header">
      {<CompanyIcon />}
      {businessName && <h1 className="business-name">{businessName}</h1>}
      {hasNavbar && (
        <div className="wrapper-navbar">
          <div className="wrapper-navbar-items">
            {navbarItems.map((link) => (
              <div className="nav-link" key={link.id}>
                {link.label}
              </div>
            ))}
          </div>
        </div>
      )}
      {/* {hasSidebar && <Sidebar sidebarData={sidebarData} isMobile={isMobile} />} */}

      {user ? (
        <div className="wrapper-account">
          <Image
            src={user.avatar}
            alt={`${user.username}'s logo`}
            className="img avatar"
            priority={true}
          />
        </div>
      ) : (
        'login'
      )}
    </section>
  )
}

export default Header
