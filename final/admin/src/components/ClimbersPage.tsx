import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError, createClimber, getClimbers, updateClimber } from '../api'
import type { ClimberData, ClimberWithMountains } from '../types'
import styles from '../Admin.module.css'
import Field from './Field'
import ListStatus, { SavedNotice } from './ListStatus'

export default function ClimbersPage() {
  const [climbers, setClimbers] = useState<ClimberWithMountains[]>()
  const [loadError, setLoadError] = useState('')
  const [loadVersion, setLoadVersion] = useState(0)
  const [editing, setEditing] = useState<ClimberWithMountains | null>()
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState<ApiError>()
  const fields = saveError?.fields ?? {}

  useEffect(() => {
    const controller = new AbortController()
    getClimbers(controller.signal)
      .then(setClimbers)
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
        'form[aria-labelledby="climber-form-title"] :is([aria-invalid="true"], [role="alert"])',
      )?.focus()
    }
  }, [saveError])

  function reload() {
    setClimbers(undefined)
    setLoadError('')
    setLoadVersion((version) => version + 1)
  }

  function openForm(climber: ClimberWithMountains | null) {
    setSaveError(undefined)
    setSaved(false)
    setEditing(climber)
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const deathYear = values.get('deathYear')
    const data: ClimberData = {
      name: String(values.get('name')),
      country: String(values.get('country')),
      birthYear: Number(values.get('birthYear') || NaN),
      deathYear: deathYear ? Number(deathYear) : null,
      bio: String(values.get('bio')),
    }

    setSaving(true)
    setSaveError(undefined)
    try {
      if (editing) await updateClimber(editing.id, data)
      else await createClimber(data)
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
      <section className={styles.panel} aria-labelledby="climbers-title">
        <div className={styles.toolbar}>
          <h2 id="climbers-title">Альпинисты</h2>
          <button type="button" className={`${styles.button} ${styles.primary}`}
            disabled={!climbers || saving || editing === null} onClick={() => openForm(null)}>
            Добавить
          </button>
        </div>
        {saved && <SavedNotice />}
        <ListStatus count={climbers?.length} error={loadError} retry={reload} />
        {climbers && climbers.length > 0 && (
          <div className={styles.tableScroll}>
            <table aria-labelledby="climbers-title">
              <thead>
                <tr>
                  <th scope="col">Имя</th>
                  <th scope="col">Страна</th>
                  <th scope="col">Годы жизни</th>
                  <th scope="col">Число вершин</th>
                  <th scope="col">Действия</th>
                </tr>
              </thead>
              <tbody>
                {climbers.map((climber) => (
                  <tr key={climber.id}>
                    <td>{climber.name}</td>
                    <td>{climber.country}</td>
                    <td className={styles.nowrap}>{climber.birthYear}{climber.deathYear === null ? '' : ` — ${climber.deathYear}`}</td>
                    <td>{climber.mountains.length}</td>
                    <td>
                      <button type="button" className={styles.button}
                        disabled={saving || editing?.id === climber.id}
                        onClick={() => openForm(climber)}>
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
          onSubmit={save} aria-labelledby="climber-form-title" noValidate>
          <h2 id="climber-form-title">{editing ? 'Изменить альпиниста' : 'Добавить альпиниста'}</h2>
          {saveError && !saveError.fields && <p className={styles.error} role="alert" tabIndex={-1}>{saveError.message}</p>}
          <fieldset disabled={saving}>
            <Field id="name" label="Имя" error={fields.name}>
              <input id="name" name="name" defaultValue={editing?.name} autoFocus required
                aria-invalid={Boolean(fields.name)} aria-describedby={fields.name ? 'name-error' : undefined} />
            </Field>
            <Field id="country" label="Страна" error={fields.country}>
              <input id="country" name="country" defaultValue={editing?.country} required
                aria-invalid={Boolean(fields.country)} aria-describedby={fields.country ? 'country-error' : undefined} />
            </Field>
            <div className={styles.pair}>
              <Field id="birthYear" label="Год рождения" error={fields.birthYear}>
                <input id="birthYear" name="birthYear" type="number" defaultValue={editing?.birthYear} required
                  aria-invalid={Boolean(fields.birthYear)} aria-describedby={fields.birthYear ? 'birthYear-error' : undefined} />
              </Field>
              <Field id="deathYear" label="Год смерти" error={fields.deathYear}>
                <input id="deathYear" name="deathYear" type="number" defaultValue={editing?.deathYear ?? ''}
                  aria-invalid={Boolean(fields.deathYear)} aria-describedby={fields.deathYear ? 'deathYear-error' : undefined} />
              </Field>
            </div>
            <Field id="bio" label="Биография" error={fields.bio}>
              <textarea id="bio" name="bio" rows={4} defaultValue={editing?.bio}
                aria-invalid={Boolean(fields.bio)} aria-describedby={fields.bio ? 'bio-error' : undefined} />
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
