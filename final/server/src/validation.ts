// Проверка входных данных (библиотека zod).
// Если данные неверные, schema.parse() выбрасывает ошибку,
// а обработчик ошибок в index.ts отвечает клиенту 400 с текстом по каждому полю.
import { z } from 'zod'

const thisYear = new Date().getFullYear()

const text = (label: string, max: number) =>
  z.string({ error: `${label}: обязательное поле` }).trim().min(1, `${label}: заполните поле`).max(max, `${label}: не длиннее ${max} символов`)

const year = (label: string) =>
  z.number({ error: `${label}: введите число` }).int(`${label}: целое число`).min(1500, `${label}: не раньше 1500`).max(thisYear, `${label}: не позже ${thisYear}`)

/** id из адреса: /api/mountains/5 → 5 */
export const idSchema = z.coerce.number({ error: 'Неверный id' }).int('Неверный id').positive('Неверный id')

/** Горная система */
export const rangeSchema = z.object({
  name: text('Название', 60),
  description: z.string().trim().max(1000, 'Описание: не длиннее 1000 символов').default(''),
})

/** Альпинист */
export const climberSchema = z
  .object({
    name: text('Имя', 80),
    country: text('Страна', 60),
    birthYear: year('Год рождения'),
    deathYear: year('Год смерти').nullable().default(null),
    bio: z.string().trim().max(1000, 'Биография: не длиннее 1000 символов').default(''),
  })
  .refine((c) => c.deathYear === null || c.deathYear >= c.birthYear, {
    message: 'Год смерти не может быть раньше года рождения',
    path: ['deathYear'],
  })

/** Вершина */
export const mountainSchema = z.object({
  name: text('Название', 80),
  country: text('Страна', 80),
  elevation: z.number({ error: 'Высота: введите число' }).int('Высота: целое число').min(100, 'Высота: не меньше 100 м').max(8849, 'Высота: не больше 8849 м'),
  lat: z.number({ error: 'Широта: введите число' }).min(-90, 'Широта: от −90 до 90').max(90, 'Широта: от −90 до 90'),
  lon: z.number({ error: 'Долгота: введите число' }).min(-180, 'Долгота: от −180 до 180').max(180, 'Долгота: от −180 до 180'),
  description: z.string().trim().max(2000, 'Описание: не длиннее 2000 символов').default(''),
  firstAscentYear: year('Год восхождения').nullable().default(null),
  rangeId: z.number({ error: 'Выберите горную систему' }).int().positive('Выберите горную систему'),
  climberId: z.number().int().positive().nullable().default(null),
})
