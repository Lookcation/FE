import { salonFixtures } from './salonFixtures'
import type { SalonDetail, SalonSummary } from './types'

export async function getSalons(): Promise<SalonSummary[]> {
  return salonFixtures.map(({ id, name, area, imageUrl, tags, startingPrice, durationMinutes }) => ({
    id, name, area, imageUrl, tags, startingPrice, durationMinutes,
  }))
}

export async function getSalon(id: string): Promise<SalonDetail | null> {
  return salonFixtures.find((salon) => salon.id === id) ?? null
}
