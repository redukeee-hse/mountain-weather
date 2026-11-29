'use client'
// Поиск и фильтр по горной системе — работают в браузере (клиентский рендеринг).
// Список вершин уже пришёл с сервера в HTML, здесь мы только скрываем лишние карточки.
import { useState } from 'react'
import { pluralize } from '@/lib/format'
import type { Mountain } from '@/lib/types'
import { MountainCard } from './MountainCard'
import styles from './MountainFilter.module.css'

export function MountainFilter({ mountains }: { mountains: Mountain[] }) {
  const [query, setQuery] = useState('')
  const [rangeName, setRangeName] = useState('')

  // Список горных систем для выпадающего списка — без повторов, по алфавиту
  const rangeNames = [...new Set(mountains.map((m) => m.range.name))].sort()

  const needle = query.trim().toLowerCase()
  const visible = mountains.filter(
    (m) =>
      (!rangeName || m.range.name === rangeName) &&
      (!needle || m.name.toLowerCase().includes(needle) || m.country.toLowerCase().includes(needle)),
  )

  return (
    <>
      <div className={styles.controls}>
        <label className={styles.field}>
          <span>Поиск</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Эльбрус, Непал…"
          />
        </label>
        <label className={styles.field}>
          <span>Горная система</span>
          <select value={rangeName} onChange={(e) => setRangeName(e.target.value)}>
            <option value="">Все</option>
            {rangeNames.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>

      <p className={styles.summary}>{pluralize(visible.length, ['вершина', 'вершины', 'вершин'])} · от самой высокой</p>

      {visible.length === 0 ? (
        <p className={styles.empty}>По вашему запросу ничего не найдено.</p>
      ) : (
        <div className={styles.grid}>
          {visible.map((m) => (
            <MountainCard key={m.id} mountain={m} />
          ))}
        </div>
      )}
    </>
  )
}
