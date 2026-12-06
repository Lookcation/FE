import { useState } from 'react'
import { emptySalonFilters } from '../../features/salons/salonFilters'
import { sortSalons, type SalonSort } from '../../features/salons/salonSort'
import { Chip } from '../../shared/ui/Chip'
import { SalonCard } from '../../features/salons/components/SalonCard'
import mapIcon from '../../assets/icons/ic_map.svg'
import { useSalonList } from '../../features/salons/useSalons'
import { SalonFilterEmpty } from './list/SalonFilterEmpty'
import { SalonListToolbar } from './list/SalonListToolbar'
import './list/SalonList.css'

export function SalonsPage() {
  const salons = useSalonList()
  const [sort, setSort] = useState<SalonSort>('popular')
  const [filters, setFilters] = useState(emptySalonFilters)
  const hasFilters = Object.values(filters).some(values => values.length > 0)

  return (
    <section className="salon-list-page" aria-labelledby="salon-list-heading">
      <header className="salon-list-intro">
        <h1 id="salon-list-heading">헤어숍 둘러보기</h1>
        <p>여행 일정과 취향에 맞는 헤어숍을 찾아보세요.</p>
      </header>
      <SalonListToolbar
        applied={filters}
        onApply={(filter, value) => setFilters(current => ({ ...current, [filter]: value }))}
        sort={sort}
        onSortChange={setSort}
      />
      {salons.status === 'loading' && <p className="salon-list-message" role="status">헤어숍을 불러오는 중이에요.</p>}
      {salons.status === 'error' && (
        <div className="salon-list-message" role="alert">
          <p>헤어숍 목록을 불러올 수 없어요.</p>
          <button type="button" onClick={salons.retry}>다시 시도</button>
        </div>
      )}
      {salons.status === 'success' && (
        <>
          {hasFilters && <SalonFilterEmpty onReset={() => setFilters(emptySalonFilters)} />}
          {!hasFilters && (salons.data.length ? (
            <ul className="salon-list">
              {sortSalons(salons.data, sort).map((salon) => (
                <li key={salon.id}><SalonCard salon={salon} /></li>
              ))}
            </ul>
          ) : <p className="salon-list-message">아직 등록된 헤어숍이 없어요.</p>)}
          {(hasFilters || salons.data.length > 0) && (
            <Chip className="salon-list-map" leadingIcon={mapIcon} disabled>지도보기</Chip>
          )}
        </>
      )}
    </section>
  )
}
