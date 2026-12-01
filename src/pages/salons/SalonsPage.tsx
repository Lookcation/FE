import { Chip } from '../../shared/ui/Chip'
import { SalonCard } from '../../features/salons/components/SalonCard'
import mapIcon from '../../assets/icons/ic_map.svg'
import { useSalonList } from '../../features/salons/useSalons'
import { SalonListToolbar } from './list/SalonListToolbar'
import './list/SalonList.css'

export function SalonsPage() {
  const salons = useSalonList()

  return (
    <section className="salon-list-page" aria-labelledby="salon-list-heading">
      <header className="salon-list-intro">
        <h1 id="salon-list-heading">헤어숍 둘러보기</h1>
        <p>여행 일정과 취향에 맞는 헤어숍을 찾아보세요.</p>
      </header>
      <SalonListToolbar />
      {salons.status === 'loading' && <p className="salon-list-message" role="status">헤어숍을 불러오는 중이에요.</p>}
      {salons.status === 'error' && (
        <div className="salon-list-message" role="alert">
          <p>헤어숍 목록을 불러올 수 없어요.</p>
          <button type="button" onClick={salons.retry}>다시 시도</button>
        </div>
      )}
      {salons.status === 'success' && (salons.data.length === 0 ? (
        <p className="salon-list-message">아직 등록된 헤어숍이 없어요.</p>
      ) : (
        <>
          <ul className="salon-list">
            {salons.data.map((salon) => (
              <li key={salon.id}><SalonCard salon={salon} /></li>
            ))}
          </ul>
          <Chip className="salon-list-map" leadingIcon={mapIcon} disabled>
            지도보기
          </Chip>
        </>
      ))}
    </section>
  )
}
