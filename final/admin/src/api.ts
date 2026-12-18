import type {
  ClimberData,
  ClimberWithMountains,
  Mountain,
  MountainData,
  RangeData,
  RangeWithMountains,
} from './types'

const apiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api').replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(message: string, public fields?: Record<string, string>) {
    super(message)
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(apiUrl + path, options)
  } catch {
    throw new ApiError('Сервер недоступен')
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null) as {
      error?: string
      fields?: Record<string, string>
    } | null
    throw new ApiError(
      body?.error ?? 'Ошибка сервера',
      response.status === 400 ? body?.fields : undefined,
    )
  }

  return response.json()
}

function json(method: 'POST' | 'PUT', data: MountainData | RangeData | ClimberData): RequestInit {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }
}

export function getMountains(signal?: AbortSignal) {
  return request<Mountain[]>('/mountains', { signal })
}

export function createMountain(data: MountainData) {
  return request<Mountain>('/mountains', json('POST', data))
}

export function updateMountain(id: number, data: MountainData) {
  return request<Mountain>(`/mountains/${id}`, json('PUT', data))
}

export function getRanges(signal?: AbortSignal) {
  return request<RangeWithMountains[]>('/ranges', { signal })
}

export function createRange(data: RangeData) {
  return request<RangeWithMountains>('/ranges', json('POST', data))
}

export function updateRange(id: number, data: RangeData) {
  return request<RangeWithMountains>(`/ranges/${id}`, json('PUT', data))
}

export function getClimbers(signal?: AbortSignal) {
  return request<ClimberWithMountains[]>('/climbers', { signal })
}

export function createClimber(data: ClimberData) {
  return request<ClimberWithMountains>('/climbers', json('POST', data))
}

export function updateClimber(id: number, data: ClimberData) {
  return request<ClimberWithMountains>(`/climbers/${id}`, json('PUT', data))
}
