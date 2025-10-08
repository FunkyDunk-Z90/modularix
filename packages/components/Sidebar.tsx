'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { Bolt } from 'lucide-react'
import {
  i_SidebarProps,
  i_SidebarItem,
  i_SidebarContent,
} from './Sidebar.types'

const sidebarSettings = {
  // icon: Bolt,
  id: 'settings',
  label: 'Settings',
  url: '/settings',
}

function Sidebar({ sidebarData, isMobile }: i_SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false)
  const pathname = usePathname()
  const { header, content, footer } = sidebarData

  useEffect(() => {
    if (isMobile) {
      setIsCollapsed(true)
    } else {
      setIsCollapsed(false)
    }
  }, [isMobile])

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
        {/* <div className="sidebar-icon">{icon}</div> */}
        <p className="item-label">{label}</p>
        {badge && (
          <div className="sidebar-badge">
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
    <aside className={`sidebar ${collapsedClassName}`}>
      <div className="sidebar-header">
        <svg
          viewBox="0 0 24 24"
          className="sidebar-toggle"
          onClick={toggleSidebar}
        >
          <path d="M7.15533 6.09469C6.94083 5.88019 6.61824 5.81603 6.33799 5.93211C6.05773 6.0482 5.875 6.32168 5.875 6.62502V19.125C5.875 19.4284 6.05773 19.7018 6.33799 19.8179C6.61824 19.934 6.94083 19.8699 7.15533 19.6554L13.4053 13.4054C13.6982 13.1125 13.6982 12.6376 13.4053 12.3447L7.15533 6.09469Z" />
          <path d="M11.6553 6.09469C11.3624 5.8018 10.8876 5.8018 10.5947 6.09469C10.3018 6.38758 10.3018 6.86246 10.5947 7.15535L16.3143 12.875L10.5947 18.5947C10.3018 18.8876 10.3018 19.3625 10.5947 19.6554C10.8876 19.9482 11.3624 19.9482 11.6553 19.6554L17.9053 13.4054C18.1982 13.1125 18.1982 12.6376 17.9053 12.3447L11.6553 6.09469Z" />
        </svg>
      </div>

      <div className="sidebar-sections">
        {content.map((section, i) => renderSidebarSection(section, i))}
      </div>

      {footer && (
        <div className="sidebar-footer">
          {renderSidebarSection(footer.content, 'footer')}
        </div>
      )}
      <div className="sidebar-settings">
        {/* {renderSidebarItem(sidebarSettings)} */}
      </div>
    </aside>
  )
}

export default Sidebar
