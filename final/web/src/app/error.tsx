'use client'
// Показывается вместо страницы, если при её рендеринге произошла ошибка
// (например, сервер API выключен). Кнопка перезагружает страницу — сервер попробует ещё раз.
// Текст ошибки не показываем: в production Next.js скрывает подробности серверных ошибок.
import styles from './status.module.css'

export default function ErrorPage() {
  return (
    <div className={styles.page}>
      <div className={`${styles.box} ${styles.error}`} role="alert">
        <span className={styles.icon} aria-hidden="true">
          ⛈️
        </span>
        <strong>Не удалось загрузить данные</strong>
        <span>Сервер с данными сейчас недоступен. Попробуйте ещё раз чуть позже.</span>
        <button type="button" className={styles.button} onClick={() => window.location.reload()}>
          Попробовать снова
        </button>
      </div>
    </div>
  )
}
