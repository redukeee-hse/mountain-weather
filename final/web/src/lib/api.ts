// Запросы к нашему API. Вызываются на сервере Next.js во время рендеринга страницы (SSR),
// поэтому посетитель сразу получает HTML с данными.
import type { ClimberWithMountains, Mountain, RangeWithMountains } from './types'

const API_URL = process.env.API_URL ?? 'http://localhost:4000/api'

/**
 * GET-запрос к API. cache: 'no-store' — не кешировать ответ:
 * при каждом открытии страницы берём свежие данные из базы.
 * Возвращает null, если записи нет (404).
 */
async function getJson<T>(path: string): Promise<T | null> {
  let response: Response
  try {
    response = await fetch(`${API_URL}${path}`, { cache: 'no-store' })
  } catch {
    throw new Error('Сервер с данными недоступен. Попробуйте обновить страницу чуть позже.')
  }

  if (response.status === 404) return null
  if (!response.ok) throw new Error(`Сервер с данными вернул ошибку ${response.status}.`)
  return response.json()
}

export async function getMountains(): Promise<Mountain[]> {
  return (await getJson<Mountain[]>('/mountains')) ?? []
}

export async function getMountain(id: string): Promise<Mountain | null> {
  // id из адреса должен быть числом, иначе такой вершины точно нет
  if (!/^\d+$/.test(id)) return null
  return getJson<Mountain>(`/mountains/${id}`)
}

export async function getRanges(): Promise<RangeWithMountains[]> {
  return (await getJson<RangeWithMountains[]>('/ranges')) ?? []
}

export async function getClimbers(): Promise<ClimberWithMountains[]> {
  return (await getJson<ClimberWithMountains[]>('/climbers')) ?? []
}
