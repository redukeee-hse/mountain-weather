// Типы данных, которые возвращает API (final/server).

export interface Range {
  id: number
  name: string
  description: string
}

export interface Climber {
  id: number
  name: string
  country: string
  birthYear: number
  deathYear: number | null
  bio: string
}

export interface Mountain {
  id: number
  name: string
  country: string
  elevation: number
  lat: number
  lon: number
  description: string
  firstAscentYear: number | null
  rangeId: number
  climberId: number | null
  range: Range
  climber: Climber | null
}

/** Краткая вершина внутри горной системы или альпиниста */
export interface MountainShort {
  id: number
  name: string
  elevation: number
  firstAscentYear?: number | null
}

export interface RangeWithMountains extends Range {
  mountains: MountainShort[]
}

export interface ClimberWithMountains extends Climber {
  mountains: MountainShort[]
}

export type RangeData = Omit<Range, 'id'>
export type ClimberData = Omit<Climber, 'id'>
export type MountainData = Omit<Mountain, 'id' | 'range' | 'climber'>
