import styles from './EmptyState.module.css'

/** Сообщение «записей пока нет» */
export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className={styles.box}>
      <span className={styles.icon} aria-hidden="true">
        🏔️
      </span>
      <strong>{title}</strong>
      <span>{text}</span>
    </div>
  )
}
