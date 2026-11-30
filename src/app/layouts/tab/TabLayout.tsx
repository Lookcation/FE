import type { ReactNode } from 'react'
import { BottomNav, type BottomNavProps } from './BottomNav'
import './TabLayout.css'

type TabLayoutProps = BottomNavProps & {
  children: ReactNode
  padded?: boolean
}

export function TabLayout({ children, links, activePath, padded = true }: TabLayoutProps) {
  return (
    <div className="tab-layout">
      <main className={padded ? 'app-content' : 'app-content app-content--flush'}>{children}</main>
      <BottomNav links={links} activePath={activePath} />
    </div>
  )
}
