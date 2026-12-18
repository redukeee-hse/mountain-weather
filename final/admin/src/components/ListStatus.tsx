import { useEffect, useRef } from 'react'
import styles from '../Admin.module.css'

export default function ListStatus({ count, error, retry }: {
  count: number | undefined
  error: string
  retry: () => void
}) {
  if (error) {
    return (
      <>
        <p className={styles.error} role="alert">{error}</p>
        <button type="button" className={styles.button} onClick={retry}>Повторить</button>
      </>
    )
  }
  if (count === undefined) return <p className={styles.muted} role="status">Загрузка…</p>
  if (count === 0) return <p className={styles.muted}>Записей пока нет</p>
  return null
}

export function SavedNotice() {
  const notice = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    notice.current?.focus()
  }, [])

  return <p ref={notice} tabIndex={-1} className={styles.notice} role="status">Сохранено</p>
}
