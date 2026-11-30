import { HomePage } from '../../pages/home/HomePage'
import { SalonsPage } from '../../pages/salons/SalonsPage'
import { SalonDetailPage } from '../../pages/salons/SalonDetailPage'
import { SavedPage } from '../../pages/saved/SavedPage'
import { StyleDetailPage } from '../../pages/styles/StyleDetailPage'
import { StylesPage } from '../../pages/styles/StylesPage'
import { AppHeader } from '../layouts/header/AppHeader'
import { TabLayout } from '../layouts/tab/TabLayout'
import homeIcon from '../../assets/icons/ic_nav_home_inactive.svg'
import homeActiveIcon from '../../assets/icons/ic_nav_home.svg'
import salonsIcon from '../../assets/icons/ic_nav_salon_inactive.svg'
import salonsActiveIcon from '../../assets/icons/ic_nav_salon_active.svg'
import savedIcon from '../../assets/icons/ic_nav_bookmark.svg'
import savedActiveIcon from '../../assets/icons/ic_nav_bookmark_active.svg'
import stylesIcon from '../../assets/icons/ic_nav_style.svg'
import stylesActiveIcon from '../../assets/icons/ic_nav_style_active.svg'

const tabRoutes = [
  {
    path: '/',
    label: '홈',
    icon: homeIcon,
    activeIcon: homeActiveIcon,
    Page: HomePage,
  },
  {
    path: '/styles',
    label: '스타일',
    icon: stylesIcon,
    activeIcon: stylesActiveIcon,
    Page: StylesPage,
  },
  {
    path: '/salons',
    label: '헤어숍',
    icon: salonsIcon,
    activeIcon: salonsActiveIcon,
    Page: SalonsPage,
    padded: false,
  },
  {
    path: '/saved',
    label: '저장',
    icon: savedIcon,
    activeIcon: savedActiveIcon,
    Page: SavedPage,
  },
]

function decodeSalonId(segment: string) {
  try {
    return decodeURIComponent(segment)
  } catch {
    return ''
  }
}

export function AppRoutes({ pathname }: { pathname: string }) {
  const path = pathname.replace(/\/$/, '') || '/'
  const tabRoute = tabRoutes.find((route) => route.path === path)

  if (tabRoute) {
    const { Page } = tabRoute

    return (
      <>
        <AppHeader variant="main" />
        <TabLayout links={tabRoutes} activePath={path} padded={tabRoute.padded}>
          <Page />
        </TabLayout>
      </>
    )
  }

  const salonRoute = /^\/salons\/([^/]+)$/.exec(path)
  if (salonRoute) {
    const id = decodeSalonId(salonRoute[1])
    return <SalonDetailPage key={id} id={id} />
  }

  if (/^\/styles\/[^/]+$/.test(path)) {
    return (
      <>
        <AppHeader variant="detail" backHref="/styles" />
        <main className="app-content">
          <StyleDetailPage />
        </main>
      </>
    )
  }

  return (
    <main className="app-content">
      <h1>페이지를 찾을 수 없어요</h1>
      <a href="/">홈으로 이동</a>
    </main>
  )
}
