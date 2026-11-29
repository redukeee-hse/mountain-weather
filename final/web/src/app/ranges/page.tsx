// Горные системы и их вершины. Рендеринг — SSR, как и на остальных страницах.
import Link from 'next/link'
import { EmptyState } from '@/components/EmptyState'
import { getRanges } from '@/lib/api'
import { formatElevation, pluralize } from '@/lib/format'
import shared from '../page.module.css'
import styles from '../list.module.css'

export const dynamic = 'force-dynamic' // SSR

export const metadata = { title: 'Горные системы — Вершины мира' }

export default async function RangesPage() {
  const ranges = await getRanges()

  return (
    <div className={shared.page}>
      <h1 className={shared.title}>Горные системы</h1>
      <p className={shared.lead}>Где находятся вершины из нашего каталога.</p>

      {ranges.length === 0 ? (
        <EmptyState title="Пока нет ни одной горной системы" text="Редактор ещё не добавил горные системы." />
      ) : (
        <div className={styles.list}>
          {ranges.map((range) => (
            <article key={range.id} id={`range-${range.id}`} className={styles.item}>
              <h2 className={styles.name}>{range.name}</h2>
              <p className={styles.meta}>{pluralize(range.mountains.length, ['вершина', 'вершины', 'вершин'])}</p>
              {range.description && <p className={styles.text}>{range.description}</p>}
              {range.mountains.length > 0 && (
                <ul className={styles.chips}>
                  {range.mountains.map((m) => (
                    <li key={m.id}>
                      <Link href={`/mountains/${m.id}`}>
                        {m.name} · {formatElevation(m.elevation)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
