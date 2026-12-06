import type { MouseEvent } from 'react'
import backIcon from '../../../assets/icons/ic_arrow_back_detail_22.svg'
import bookmarkIcon from '../../../assets/icons/ic_bookmark_detail_22.svg'
import savedBookmarkIcon from '../../../assets/icons/ic_bookmark_saved.svg'
import detailLogo from '../../../assets/brand/detail-logo.svg'
import mainLogo from '../../../assets/brand/main-logo.svg'
import searchIcon from '../../../assets/icons/ic_search_22.svg'
import './AppHeader.css'

type AppHeaderProps =
  | { variant: 'main'; onSearch?: () => void }
  | { variant: 'detail'; backHref: string; onBookmark?: () => void; bookmarked?: boolean; hideBookmark?: boolean }

function goBack(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return
  }

  if (window.history.length > 1 && document.referrer.startsWith(`${window.location.origin}/`)) {
    event.preventDefault()
    window.history.back()
  }
}

export function AppHeader(props: AppHeaderProps) {
  const isDetail = props.variant === 'detail'
  const action = isDetail ? props.onBookmark : props.onSearch
  const detailActionIcon = isDetail && props.bookmarked ? savedBookmarkIcon : bookmarkIcon

  return (
    <header className={isDetail ? 'app-header app-header--detail' : 'app-header'}>
      {isDetail && (
        <a
          className="app-header__control"
          href={props.backHref}
          onClick={goBack}
          aria-label="뒤로 가기"
        >
          <img src={backIcon} alt="" width={22} height={22} />
        </a>
      )}
      <a className="app-header__logo" href="/" aria-label="Lookcation 홈">
        <img src={isDetail ? detailLogo : mainLogo} alt="" />
      </a>
      {(!isDetail || !props.hideBookmark) && (
        <button
          className="app-header__control"
          type="button"
          aria-label={isDetail ? '저장' : '검색'}
          aria-pressed={isDetail ? props.bookmarked : undefined}
          disabled={!action}
          onClick={action}
        >
          <img src={isDetail ? detailActionIcon : searchIcon} alt="" width={22} height={22} />
        </button>
      )}
    </header>
  )
}
