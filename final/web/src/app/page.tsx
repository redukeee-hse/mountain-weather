// Главная: список всех вершин.
// Рендеринг — SSR: страница собирается на сервере при каждом запросе,
// поэтому посетитель сразу получает HTML с вершинами, а правки из бэкофиса
// видны при следующем открытии страницы.
import { EmptyState } from '@/components/EmptyState'
import { MountainFilter } from '@/components/MountainFilter'
import { getMountains } from '@/lib/api'
import styles from './page.module.css'

export const dynamic = 'force-dynamic' // SSR: не кешировать страницу, рендерить на каждый запрос

export default async function HomePage() {
  const mountains = await getMountains()

  return (
    <>
      <section className={styles.hero}>
        <svg className={styles.heroMountains} viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
          <path className={styles.heroFar} d="M0 160 L120 100 L220 140 L340 60 L460 130 L600 40 L720 120 L860 70 L1000 140 L1140 80 L1300 130 L1440 90 L1440 220 L0 220 Z" />
          <path className={styles.heroNear} d="M0 200 L180 160 L320 190 L480 150 L640 195 L800 155 L980 190 L1150 160 L1300 190 L1440 170 L1440 220 L0 220 Z" />
        </svg>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Высочайшие вершины мира</h1>
          <p className={styles.lead}>
            Горы всех континентов: высота, горная система, кто и когда поднялся первым — и погода на вершине прямо
            сейчас.
          </p>
        </div>
      </section>

      <div className={`${styles.page} ${styles.afterHero}`}>
        {mountains.length === 0 ? (
          <EmptyState title="Пока нет ни одной вершины" text="Редактор ещё не добавил вершины. Загляните позже!" />
        ) : (
          <MountainFilter mountains={mountains} />
        )}
      </div>
    </>
  )
}
