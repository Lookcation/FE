import { SalonImage } from '../../../features/salons/components/SalonImage'
import { useState } from 'react'
import { formatYen } from '../../../features/salons/formatYen'
import type { SalonDetail } from '../../../features/salons/types'
import './SalonOverview.css'

export function SalonOverview({ salon }: { salon: SalonDetail }) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const photo = salon.gallery[selectedIndex] ?? { imageUrl: salon.imageUrl, alt: `${salon.name} 대표 사진` }

  return (
    <section className="salon-overview" aria-labelledby="salon-name">
      <div className="salon-gallery">
        <SalonImage className="salon-gallery__hero" src={photo.imageUrl} alt={photo.alt} />
        {salon.gallery.length > 1 && (
          <div className="salon-gallery__thumbnails" role="group" aria-label="매장 사진 선택">
            {salon.gallery.map((item, index) => (
              <button
                key={item.alt}
                type="button"
                aria-label={`${item.alt} 보기`}
                aria-pressed={index === selectedIndex}
                onClick={() => setSelectedIndex(index)}
              >
                <SalonImage src={item.imageUrl} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="salon-overview__intro">
        <p className="salon-overview__area">{salon.area}</p>
        <h1 id="salon-name">{salon.name}</h1>
        <p className="salon-overview__price">
          <span>{salon.category}</span>
          <strong>{formatYen(salon.startingPrice)}부터</strong>
        </p>
        <p className="salon-overview__description">{salon.description}</p>
      </div>
    </section>
  )
}
