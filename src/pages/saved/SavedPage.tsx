import { useState } from 'react'
import emptyBookmarkIcon from '../../assets/icons/ic_bookmark_empty.svg'
import { SalonCard } from '../../features/salons/components/SalonCard'
import { useSavedSalonIds } from '../../features/salons/useSalonBookmarks'
import { useSalonList } from '../../features/salons/useSalons'
import { ActionButton } from '../../shared/ui/ActionButton'
import './SavedPage.css'

const categories = {
  styles: { label: '스타일', description: '마음에 드는 헤어스타일을 저장해 보세요.', href: '/styles' },
  salons: { label: '헤어숍', description: '마음에 드는 헤어숍을 저장해 보세요.', href: '/salons' },
} as const

type SavedCategory = keyof typeof categories

function SavedEmpty({ category }: { category: SavedCategory }) {
  const { label, description, href } = categories[category]
  return (
    <div className="saved-salons-empty">
      <img src={emptyBookmarkIcon} alt="" width="40" height="40" />
      <div role="status">
        <h2>아직 저장한 {label}이 없어요</h2>
        <p>{description}</p>
      </div>
      <a className="action-button saved-salons-empty__link" href={href}>{label} 둘러보기</a>
    </div>
  )
}

function SavedSalons({ ids }: { ids: ReadonlySet<string> }) {
  const salons = useSalonList()
  if (salons.status === 'loading') {
    return <p role="status">저장한 헤어숍을 불러오는 중이에요.</p>
  }
  if (salons.status === 'error') {
    return (
      <div role="alert">
        <p>저장한 헤어숍을 불러올 수 없어요.</p>
        <ActionButton variant="outline" onClick={salons.retry}>다시 시도</ActionButton>
      </div>
    )
  }

  const salonsById = new Map(salons.data.map(salon => [salon.id, salon]))
  const savedSalons = Array.from(ids, id => salonsById.get(id)).filter(salon => salon !== undefined)
  if (!savedSalons.length) return <SavedEmpty category="salons" />
  return (
    <ul className="salon-list">
      {savedSalons.map(salon => <li key={salon.id}><SalonCard salon={salon} /></li>)}
    </ul>
  )
}

export function SavedPage() {
  const [category, setCategory] = useState<SavedCategory>('salons')
  const savedIds = useSavedSalonIds()
  return (
    <section className="saved-salons" aria-labelledby="saved-salons-heading">
      <header className="saved-salons__intro">
        <h1 id="saved-salons-heading">저장 목록</h1>
        <p>이 브라우저에 저장된 목록이에요</p>
      </header>
      <div className="saved-salons__categories" role="group" aria-label="저장 카테고리">
        {(['styles', 'salons'] as const).map(key => (
          <button key={key} type="button" aria-pressed={category === key} onClick={() => setCategory(key)}>
            {categories[key].label}
          </button>
        ))}
      </div>
      {category === 'salons' && savedIds.size > 0
        ? <SavedSalons ids={savedIds} />
        : <SavedEmpty category={category} />}
    </section>
  )
}
