// Текущая погода на вершине из Open-Meteo (как во ДЗ №2–3).
// Параметр elevation пересчитывает температуру на высоту вершины.

export interface Weather {
  temperature: number
  windSpeed: number
  text: string
  icon: string
}

const CODES: Record<number, [string, string]> = {
  0: ['Ясно', '☀️'],
  1: ['Преимущественно ясно', '🌤️'],
  2: ['Переменная облачность', '⛅'],
  3: ['Пасмурно', '☁️'],
  45: ['Туман', '🌫️'],
  48: ['Туман с изморозью', '🌫️'],
  51: ['Морось', '🌦️'],
  53: ['Морось', '🌦️'],
  55: ['Сильная морось', '🌧️'],
  61: ['Небольшой дождь', '🌦️'],
  63: ['Дождь', '🌧️'],
  65: ['Сильный дождь', '🌧️'],
  71: ['Небольшой снег', '🌨️'],
  73: ['Снег', '🌨️'],
  75: ['Сильный снегопад', '❄️'],
  77: ['Снежная крупа', '🌨️'],
  80: ['Ливень', '🌦️'],
  81: ['Ливень', '🌧️'],
  82: ['Сильный ливень', '⛈️'],
  85: ['Снежный заряд', '🌨️'],
  86: ['Сильный снежный заряд', '❄️'],
  95: ['Гроза', '⛈️'],
  96: ['Гроза с градом', '⛈️'],
  99: ['Сильная гроза с градом', '⛈️'],
}

interface OpenMeteoResponse {
  current: { temperature_2m: number; wind_speed_10m: number; weather_code: number }
}

/** Погода сейчас; null — если сервис погоды недоступен (страница всё равно откроется). */
export async function getWeather(lat: number, lon: number, elevation: number): Promise<Weather | null> {
  const url =
    'https://api.open-meteo.com/v1/forecast' +
    `?latitude=${lat}&longitude=${lon}&elevation=${elevation}` +
    '&current=temperature_2m,wind_speed_10m,weather_code&wind_speed_unit=kmh'

  try {
    const response = await fetch(url, { cache: 'no-store' })
    if (!response.ok) return null
    const { current } = (await response.json()) as OpenMeteoResponse
    const [text, icon] = CODES[current.weather_code] ?? ['Нет данных', '❔']
    return {
      temperature: Math.round(current.temperature_2m),
      windSpeed: Math.round(current.wind_speed_10m),
      text,
      icon,
    }
  } catch {
    return null
  }
}
