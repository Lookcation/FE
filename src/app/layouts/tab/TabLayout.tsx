import type { ReactNode } from 'react'
import { BottomNav, type BottomNavProps } from './BottomNav'
import './TabLayout.css'

type TabLayoutProps = BottomNavProps & {
  children: ReactNode
}

export function TabLayout({ children, links, activePath }: TabLayoutProps) {
  return (
    <div className="tab-layout">
      <main className="app-content">{children}</main>
      <BottomNav links={links} activePath={activePath} />
    </div>
  )
}
