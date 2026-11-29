import Link from 'next/link'
import { formatElevation } from '@/lib/format'
import type { Mountain } from '@/lib/types'
import styles from './MountainCard.module.css'

/** Карточка вершины в списке; вся карточка — ссылка на страницу вершины */
export function MountainCard({ mountain }: { mountain: Mountain }) {
  // Чем выше гора, тем выше пик на картинке (от 30% до 85% высоты)
  const peak = 30 + (mountain.elevation / 8849) * 55

  return (
    <Link href={`/mountains/${mountain.id}`} className={styles.card}>
      <div className={styles.media}>
        <svg className={styles.ridge} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className={styles.back} d="M0 100 L0 70 L20 55 L35 68 L55 48 L75 62 L100 50 L100 100 Z" />
          <path className={styles.front} d={`M0 100 L0 85 L30 ${100 - peak + 25} L50 ${100 - peak} L72 ${100 - peak + 30} L100 80 L100 100 Z`} />
        </svg>
        <span className={styles.chip}>{mountain.range.name}</span>
        <span className={styles.elevation}>{formatElevation(mountain.elevation)}</span>
      </div>
      <div className={styles.body}>
        <h2 className={styles.title}>{mountain.name}</h2>
        <p className={styles.muted}>{mountain.country}</p>
        <p className={styles.ascent}>
          {mountain.firstAscentYear ? `Первое восхождение: ${mountain.firstAscentYear}` : 'Год восхождения неизвестен'}
        </p>
      </div>
    </Link>
  )
}
