import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError, createRange, getRanges, updateRange } from '../api'
import type { RangeData, RangeWithMountains } from '../types'
import styles from '../Admin.module.css'
import Field from './Field'
import ListStatus, { SavedNotice } from './ListStatus'

export default function RangesPage() {
  const [ranges, setRanges] = useState<RangeWithMountains[]>()
  const [loadError, setLoadError] = useState('')
  const [loadVersion, setLoadVersion] = useState(0)
  const [editing, setEditing] = useState<RangeWithMountains | null>()
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState<ApiError>()
  const fields = saveError?.fields ?? {}

  useEffect(() => {
    const controller = new AbortController()
    getRanges(controller.signal)
      .then(setRanges)
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setLoadError(error instanceof ApiError ? error.message : 'Не удалось загрузить список')
        }
      })
    return () => controller.abort()
  }, [loadVersion])

  useEffect(() => {
    if (saveError) {
      document.querySelector<HTMLElement>(
        'form[aria-labelledby="range-form-title"] :is([aria-invalid="true"], [role="alert"])',
      )?.focus()
    }
  }, [saveError])

  function reload() {
    setRanges(undefined)
    setLoadError('')
    setLoadVersion((version) => version + 1)
  }

  function openForm(range: RangeWithMountains | null) {
    setSaveError(undefined)
    setSaved(false)
    setEditing(range)
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const data: RangeData = {
      name: String(values.get('name')),
      description: String(values.get('description')),
    }

    setSaving(true)
    setSaveError(undefined)
    try {
      if (editing) await updateRange(editing.id, data)
      else await createRange(data)
      setEditing(undefined)
      setSaved(true)
      reload()
    } catch (error) {
      setSaveError(error instanceof ApiError ? error : new ApiError('Не удалось сохранить запись'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className={styles.layout}>
      <section className={styles.panel} aria-labelledby="ranges-title">
        <div className={styles.toolbar}>
          <h2 id="ranges-title">Горные системы</h2>
          <button type="button" className={`${styles.button} ${styles.primary}`}
            disabled={!ranges || saving || editing === null} onClick={() => openForm(null)}>
            Добавить
          </button>
        </div>
        {saved && <SavedNotice />}
        <ListStatus count={ranges?.length} error={loadError} retry={reload} />
        {ranges && ranges.length > 0 && (
          <div className={styles.tableScroll}>
            <table aria-labelledby="ranges-title">
              <thead>
                <tr>
                  <th scope="col">Название</th>
                  <th scope="col">Число вершин</th>
                  <th scope="col">Действия</th>
                </tr>
              </thead>
              <tbody>
                {ranges.map((range) => (
                  <tr key={range.id}>
                    <td>{range.name}</td>
                    <td>{range.mountains.length}</td>
                    <td>
                      <button type="button" className={styles.button}
                        disabled={saving || editing?.id === range.id}
                        onClick={() => openForm(range)}>
                        Изменить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {editing !== undefined && (
        <form key={editing?.id ?? 'new'} className={`${styles.panel} ${styles.form}`}
          onSubmit={save} aria-labelledby="range-form-title" noValidate>
          <h2 id="range-form-title">{editing ? 'Изменить горную систему' : 'Добавить горную систему'}</h2>
          {saveError && !saveError.fields && <p className={styles.error} role="alert" tabIndex={-1}>{saveError.message}</p>}
          <fieldset disabled={saving}>
            <Field id="name" label="Название" error={fields.name}>
              <input id="name" name="name" defaultValue={editing?.name} autoFocus required
                aria-invalid={Boolean(fields.name)} aria-describedby={fields.name ? 'name-error' : undefined} />
            </Field>
            <Field id="description" label="Описание" error={fields.description}>
              <textarea id="description" name="description" rows={4} defaultValue={editing?.description}
                aria-invalid={Boolean(fields.description)} aria-describedby={fields.description ? 'description-error' : undefined} />
            </Field>
            <div className={styles.actions}>
              <button type="submit" className={`${styles.button} ${styles.primary}`}>
                {saving ? 'Сохранение…' : 'Сохранить'}
              </button>
              <button type="button" className={styles.button} onClick={() => setEditing(undefined)}>Отмена</button>
            </div>
          </fieldset>
        </form>
      )}
    </div>
  )
}
