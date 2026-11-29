// Страница одной вершины: /mountains/5
// Рендеринг — SSR: при каждом запросе сервер Next.js берёт вершину из API
// (вместе с горной системой и первовосходителем) и текущую погоду, собирает HTML
// и отдаёт его посетителю. Правка из бэкофиса видна при следующем открытии страницы.
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getMountain } from '@/lib/api'
import { formatElevation, formatLifeYears, formatTemp } from '@/lib/format'
import { getWeather } from '@/lib/weather'
import shared from '../../page.module.css'
import styles from './page.module.css'

export const dynamic = 'force-dynamic' // SSR

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const mountain = await getMountain((await params).id)
  return { title: mountain ? `${mountain.name} — Вершины мира` : 'Вершина не найдена' }
}

export default async function MountainPage({ params }: Props) {
  const { id } = await params
  const mountain = await getMountain(id)
  if (!mountain) notFound() // → страница not-found.tsx

  const weather = await getWeather(mountain.lat, mountain.lon, mountain.elevation)
  const { range, climber } = mountain

  return (
    <div className={shared.page}>
      <Link href="/" className={styles.back}>
        ← Все вершины
      </Link>

      <header className={styles.header}>
        <p className={styles.eyebrow}>
          {range.name} · {mountain.country}
        </p>
        <h1 className={shared.title}>{mountain.name}</h1>
        <p className={styles.elevation}>{formatElevation(mountain.elevation)}</p>
      </header>

      <div className={styles.layout}>
        <div className={styles.main}>
          {mountain.description && <p className={styles.description}>{mountain.description}</p>}

          <dl className={styles.facts}>
            <div>
              <dt>Горная система</dt>
              <dd>
                <Link href={`/ranges#range-${range.id}`}>{range.name}</Link>
              </dd>
            </div>
            <div>
              <dt>Страна</dt>
              <dd>{mountain.country}</dd>
            </div>
            <div>
              <dt>Первое восхождение</dt>
              <dd>{mountain.firstAscentYear ?? 'неизвестно'}</dd>
            </div>
            <div>
              <dt>Координаты</dt>
              <dd>
                {mountain.lat.toFixed(4)}, {mountain.lon.toFixed(4)}
              </dd>
            </div>
          </dl>
        </div>

        <aside className={styles.side}>
          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>Погода на вершине сейчас</h2>
            {weather ? (
              <div className={styles.weather}>
                <span className={styles.weatherIcon} aria-hidden="true">
                  {weather.icon}
                </span>
                <div>
                  <div className={styles.temp}>{formatTemp(weather.temperature)}</div>
                  <div>
                    {weather.text} · ветер {weather.windSpeed} км/ч
                  </div>
                </div>
              </div>
            ) : (
              <p className={styles.muted}>Сервис погоды сейчас недоступен.</p>
            )}
          </section>

          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>Первовосходитель</h2>
            {climber ? (
              <>
                <Link href={`/climbers#climber-${climber.id}`} className={styles.climberName}>
                  {climber.name}
                </Link>
                <p className={styles.muted}>
                  {climber.country} · {formatLifeYears(climber.birthYear, climber.deathYear)}
                </p>
                {climber.bio && <p className={styles.bio}>{climber.bio}</p>}
              </>
            ) : (
              <p className={styles.muted}>Нет данных о первовосходителе.</p>
            )}
          </section>
        </aside>
      </div>
    </div>
  )
}
