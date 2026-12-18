import type { ReactNode } from 'react'
import styles from '../Admin.module.css'

type FieldProps = {
  id: string
  label: string
  error?: string
  children: ReactNode
}

export default function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span id={`${id}-error`} className={styles.fieldError} role="alert">{error}</span>}
    </div>
  )
}
