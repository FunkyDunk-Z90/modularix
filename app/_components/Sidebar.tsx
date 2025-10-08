'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image, { StaticImageData } from 'next/image'

interface i_SidebarItem {
  icon: StaticImageData
  id: string
  label: string
  url: string
  badge?: string
}

interface i_User {
  avatar: StaticImageData
  username: string
  url: string
}

interface i_SidebarHeader {
  logo: StaticImageData
}

interface i_SidebarContent {
  sectionName?: string
  sectionContents: i_SidebarItem[]
}

interface i_SidebarFooter {
  user: i_User
  settings: i_SidebarContent
}

export interface i_SidebarData {
  header: i_SidebarHeader
  content: i_SidebarContent[]
  footer: i_SidebarFooter
}

interface i_SidebarProps {
  sidebarData: i_SidebarData
  isMobile: boolean
}

function Sidebar({ sidebarData, isMobile }: i_SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false)
  const pathname = usePathname()
  const { header, content, footer } = sidebarData

  const toggleSidebar = () => setIsCollapsed((prev) => !prev)
  const collapsedClassName = isCollapsed ? 'collapsed' : ''

  const renderSidebarItem = (item: i_SidebarItem) => {
    const { id, label, url, badge, icon } = item
    const isActive = pathname === url

    return (
      <Link
        key={id}
        href={url}
        className={`sidebar-item ${isActive ? 'active' : ''} ${
          isCollapsed ? 'collapsed' : ''
        }`}
      >
        <Image src={icon} alt={`${label} icon`} className="sidebar-icon" />
        <p className="item-label">{label}</p>
        {badge && (
          <div className="wrapper-sidebar-badge">
            <p className="item-badge">{badge}</p>
          </div>
        )}
      </Link>
    )
  }

  const renderSidebarSection = (
    section: i_SidebarContent,
    key?: string | number
  ) => {
    const { sectionName, sectionContents } = section
    return (
      <div className="sidebar-section" key={key}>
        {!isCollapsed && sectionName && (
          <h2 className="section-name">{sectionName}</h2>
        )}
        {sectionContents.map(renderSidebarItem)}
      </div>
    )
  }

  return (
    <div className={`wrapper-sidebar ${collapsedClassName}`}>
      {/* Header */}
      <div className="wrapper-sidebar-header">
        {header.logo && (
          <Image
            src={header.logo}
            alt={`company logo`}
            className="sidebar-brand"
          />
        )}
        <svg
          viewBox="0 0 24 24"
          className="sidebar-toggle"
          onClick={toggleSidebar}
        >
          <path d="M7.15533 6.09469C6.94083 5.88019 6.61824 5.81603 6.33799 5.93211C6.05773 6.0482 5.875 6.32168 5.875 6.62502V19.125C5.875 19.4284 6.05773 19.7018 6.33799 19.8179C6.61824 19.934 6.94083 19.8699 7.15533 19.6554L13.4053 13.4054C13.6982 13.1125 13.6982 12.6376 13.4053 12.3447L7.15533 6.09469Z" />
          <path d="M11.6553 6.09469C11.3624 5.8018 10.8876 5.8018 10.5947 6.09469C10.3018 6.38758 10.3018 6.86246 10.5947 7.15535L16.3143 12.875L10.5947 18.5947C10.3018 18.8876 10.3018 19.3625 10.5947 19.6554C10.8876 19.9482 11.3624 19.9482 11.6553 19.6554L17.9053 13.4054C18.1982 13.1125 18.1982 12.6376 17.9053 12.3447L11.6553 6.09469Z" />
        </svg>
      </div>

      {/* Main Content Sections */}
      <div className="wrapper-sidebar-sections">
        {content.map((section, i) => renderSidebarSection(section, i))}
      </div>

      {/* Footer */}
      <div className="wrapper-sidebar-footer">
        {renderSidebarSection(footer.settings, 'footer')}
      </div>
    </div>
  )
}

export default Sidebar
