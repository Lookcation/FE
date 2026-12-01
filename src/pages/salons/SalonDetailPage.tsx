import { AppHeader } from '../../app/layouts/header/AppHeader'
import connectionIcon from '../../assets/icons/ic_connection_unavailable.svg'
import unavailableIcon from '../../assets/icons/ic_content_unavailable.svg'
import { useSalonDetail } from '../../features/salons/useSalons'
import { useSalonBookmark } from '../../features/salons/useSalonBookmarks'
import { SalonInformation } from './detail/SalonInformation'
import { SalonOverview } from './detail/SalonOverview'
import './SalonDetailPage.css'

export function SalonDetailPage({ id }: { id: string }) {
  const query = useSalonDetail(id)
  const { saved, toggle } = useSalonBookmark(id)
  const salon = query.status === 'success' ? query.data : null
  const failed = query.status === 'error'

  return (
    <>
      <AppHeader
        variant="detail"
        backHref="/salons"
        hideBookmark={!salon}
        bookmarked={saved}
        onBookmark={toggle}
      />
      {salon ? (
        <main className="salon-detail-page">
          <SalonOverview salon={salon} />
          <SalonInformation salon={salon} />
        </main>
      ) : (
        <main className="salon-detail-status">
          {query.status === 'loading' ? (
            <p role="status">헤어숍 정보를 불러오는 중이에요.</p>
          ) : (
            <>
              <span className="salon-detail-status__icon">
                <img src={failed ? connectionIcon : unavailableIcon} alt="" />
              </span>
              <div>
                <h1>{failed ? '헤어숍 정보를 불러올 수 없어요' : '콘텐츠를 찾을 수 없어요'}</h1>
                <p>{failed ? '네트워크 연결을 확인한 뒤 다시 시도해 주세요.' : '삭제되었거나 공개가 종료된 콘텐츠예요.'}</p>
              </div>
              {failed ? (
                <button type="button" onClick={query.retry}>다시 시도</button>
              ) : (
                <a href="/salons">목록으로</a>
              )}
            </>
          )}
        </main>
      )}
    </>
  )
}
