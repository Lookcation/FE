import './BottomNav.css'

type TabLink = {
  path: string
  label: string
  icon: string
  activeIcon: string
}

export type BottomNavProps = {
  links: readonly TabLink[]
  activePath: string
}

export function BottomNav({ links, activePath }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="주 메뉴">
      {links.map(({ path, label, icon, activeIcon }) => {
        const isActive = path === activePath

        return (
          <a
            key={path}
            className="bottom-nav__link"
            href={path}
            aria-current={isActive ? 'page' : undefined}
          >
            <img src={isActive ? activeIcon : icon} alt="" width={20} height={20} />
            {label}
          </a>
        )
      })}
    </nav>
  )
}
