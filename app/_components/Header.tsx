'use client'

import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'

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
  businessName: string
  hasNavbar: boolean
  hasSidebar: boolean
  navbarItems: i_Link[]
  user?: i_User
  isMobile: boolean
}

function Header({
  businessName,
  logo,
  brand,
  hasNavbar,
  hasSidebar,
  navbarItems,
  user,
  isMobile,
}: i_headerProps) {
  const CompanyIcon = () => {
    if (brand && !isMobile) {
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
          className="img logo m"
          priority={true}
        />
      )
    }
  }

  return (
    <header className="header">
      <div className={`company-logo ${hasSidebar ? 'has-sidebar' : ''}`}>
        <Link href={'/'}>
          <CompanyIcon />
        </Link>
      </div>
      {hasNavbar && (
        <div className="navbar">
          <div className="navbar-items">
            {navbarItems.map((link) => (
              <div className="nav-link" key={link.id}>
                {link.label}
              </div>
            ))}
          </div>
        </div>
      )}

      {user ? (
        <div className="account">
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
    </header>
  )
}

export default Header
