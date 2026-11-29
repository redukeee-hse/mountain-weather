import Link from 'next/link'
import styles from './Header.module.css'

/** Шапка сайта с меню по трём разделам */
export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span aria-hidden="true">🏔️</span> Вершины мира
        </Link>
        <nav className={styles.nav} aria-label="Разделы сайта">
          <Link href="/">Вершины</Link>
          <Link href="/ranges">Горные системы</Link>
          <Link href="/climbers">Альпинисты</Link>
        </nav>
      </div>
    </header>
  )
}
