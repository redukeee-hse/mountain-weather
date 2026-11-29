// Страница 404: неизвестный адрес или вершины с таким id нет
import Link from 'next/link'
import styles from './status.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.box}>
        <span className={styles.icon} aria-hidden="true">
          🧭
        </span>
        <strong>Такой страницы нет</strong>
        <span>Возможно, вершину удалили или в адресе опечатка.</span>
        <Link href="/" className={styles.button}>
          Ко всем вершинам
        </Link>
      </div>
    </div>
  )
}
