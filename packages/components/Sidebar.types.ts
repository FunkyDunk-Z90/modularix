import type { StaticImageData } from 'next/image'

export interface i_SidebarItem {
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

export interface i_SidebarContent {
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

export interface i_SidebarProps {
  sidebarData: i_SidebarData
  isMobile: boolean
}
