// Альпинисты-первовосходители и их вершины. Рендеринг — SSR.
import Link from 'next/link'
import { EmptyState } from '@/components/EmptyState'
import { getClimbers } from '@/lib/api'
import { formatLifeYears } from '@/lib/format'
import shared from '../page.module.css'
import styles from '../list.module.css'

export const dynamic = 'force-dynamic' // SSR

export const metadata = { title: 'Альпинисты — Вершины мира' }

export default async function ClimbersPage() {
  const climbers = await getClimbers()

  return (
    <div className={shared.page}>
      <h1 className={shared.title}>Альпинисты</h1>
      <p className={shared.lead}>Кто первым поднялся на вершины из нашего каталога.</p>

      {climbers.length === 0 ? (
        <EmptyState title="Пока нет ни одного альпиниста" text="Редактор ещё не добавил альпинистов." />
      ) : (
        <div className={styles.list}>
          {climbers.map((climber) => (
            <article key={climber.id} id={`climber-${climber.id}`} className={styles.item}>
              <h2 className={styles.name}>{climber.name}</h2>
              <p className={styles.meta}>
                {climber.country} · {formatLifeYears(climber.birthYear, climber.deathYear)}
              </p>
              {climber.bio && <p className={styles.text}>{climber.bio}</p>}
              {climber.mountains.length > 0 ? (
                <ul className={styles.chips}>
                  {climber.mountains.map((m) => (
                    <li key={m.id}>
                      <Link href={`/mountains/${m.id}`}>
                        {m.name}
                        {m.firstAscentYear ? ` · ${m.firstAscentYear}` : ''}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.meta}>Вершин в каталоге пока нет.</p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
