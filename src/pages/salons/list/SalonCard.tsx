import { IconButton } from '../../../shared/ui/IconButton'
import { SalonImage } from '../../../features/salons/components/SalonImage'
import { Tag } from '../../../shared/ui/Tag'
import bookmarkIcon from '../../../assets/icons/ic_salon_bookmark.svg'
import clockIcon from '../../../assets/icons/ic_clock.svg'
import pinIcon from '../../../assets/icons/ic_map_pin.svg'
import { formatYen } from '../../../features/salons/formatYen'
import type { SalonSummary } from '../../../features/salons/types'

export function SalonCard({ salon }: { salon: SalonSummary }) {
  return (
    <article className="salon-card">
      <a className="salon-card__link" href={`/salons/${encodeURIComponent(salon.id)}`}>
        <div className="salon-card__photo">
          <SalonImage src={salon.imageUrl} />
          <div className="salon-card__tags">
            {salon.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
          </div>
        </div>
        <div className="salon-card__info">
          <h2>{salon.name}</h2>
          <div className="salon-card__comparison">
            <p className="salon-card__metadata">
              <span><img src={pinIcon} alt="" width={14} height={14} />{salon.area}</span>
              <span><img src={clockIcon} alt="" width={14} height={14} />약 {salon.durationMinutes}분</span>
            </p>
            <p className="salon-card__price"><strong>{formatYen(salon.startingPrice)}</strong>부터</p>
          </div>
        </div>
      </a>
      <IconButton className="salon-card__bookmark" icon={bookmarkIcon} aria-label={`${salon.name} 저장`} disabled />
    </article>
  )
}
