import { useId } from 'react'
import checkIcon from '../../../assets/icons/ic_check.svg'
import { Chip } from '../../../shared/ui/Chip'
import { amenities, prices, regions, styles } from '../../../features/salons/salonFilterFixtures'
import './SalonFilterOptions.css'

type SelectionProps = {
  selected: string[]
  onChange: (selected: string[]) => void
}

function toggleOption(selected: string[], option: string) {
  return selected.includes(option) ? selected.filter(value => value !== option) : [...selected, option]
}

function RegionOptions({ selected, onChange }: SelectionProps) {
  const [region = '전체', district = ''] = selected
  const citySelection = region === '전체' ? [] : [region]
  const regionLabel = region === '전체' ? region : `${region} 전체`

  return (
    <>
      <div className="salon-filter-regions">
        <div className="salon-filter-cities" role="group" aria-label="여행 지역">
          <h3>여행 지역</h3>
          {Object.keys(regions).map(name => (
            <button type="button" key={name} aria-pressed={region === name}
              onClick={() => onChange(name === '전체' ? [] : [name])}>
              {name}
            </button>
          ))}
        </div>
        <div role="group" aria-label="세부 지역">
          <h3>세부 지역</h3>
          {['', ...regions[region]].map(name => (
            <button type="button" key={name} aria-pressed={district === name}
              onClick={() => onChange(name ? [region, name] : citySelection)}>
              {name || regionLabel}
              {district === name && <img src={checkIcon} alt="" />}
            </button>
          ))}
        </div>
      </div>
      <div className="salon-filter-selection">
        선택한 지역 <strong>{district ? `${region} › ${district}` : regionLabel}</strong>
      </div>
    </>
  )
}

function PriceOptions({ selected, onChange }: SelectionProps) {
  const name = useId()
  return (
    <div className="salon-filter-prices" role="group" aria-label="가격 범위">
      {prices.map(price => (
        <label className="salon-filter-choice" key={price}>
          {price}
          <input type="radio" name={name} checked={price === (selected[0] ?? '전체')}
            onChange={() => onChange(price === '전체' ? [] : [price])} />
        </label>
      ))}
    </div>
  )
}

function StyleOptions({ selected, onChange }: SelectionProps) {
  return (
    <div className="salon-filter-groups">
      {styles.map(({ title, rows }) => (
        <section className="salon-filter-group" key={title} aria-label={title}>
          <h3>{title}</h3>
          {rows.map(row => (
            <div className="salon-filter-chips" key={row[0]}>
              {row.map(option => (
                <Chip key={option} aria-pressed={selected.includes(option)} onClick={() => onChange(toggleOption(selected, option))}>
                  {option}
                </Chip>
              ))}
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}

function TravelOptions({ selected, onChange }: SelectionProps) {
  return (
    <div className="salon-filter-groups salon-filter-groups--travel">
      {amenities.map(({ title, options }) => (
        <section className="salon-filter-group" key={title} aria-label={title}>
          <h3>{title}</h3>
          {options.map(option => (
            <label key={option} className="salon-filter-choice">
              {option}
              <input type="checkbox" checked={selected.includes(option)} onChange={() => onChange(toggleOption(selected, option))} />
            </label>
          ))}
        </section>
      ))}
    </div>
  )
}

const optionsByFilter = { 지역: RegionOptions, 가격: PriceOptions, 스타일: StyleOptions, '여행 편의': TravelOptions }

export function SalonFilterOptions({ filter, ...props }: SelectionProps & { filter: keyof typeof optionsByFilter }) {
  const Options = optionsByFilter[filter]
  return <Options {...props} />
}
