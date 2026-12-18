import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError, createMountain, getClimbers, getMountains, getRanges, updateMountain } from '../api'
import type { Climber, Mountain, MountainData, Range } from '../types'
import styles from '../Admin.module.css'
import Field from './Field'
import ListStatus, { SavedNotice } from './ListStatus'

type Catalog = {
  mountains: Mountain[]
  ranges: Range[]
  climbers: Climber[]
}

export default function MountainsPage() {
  const [catalog, setCatalog] = useState<Catalog>()
  const [loadError, setLoadError] = useState('')
  const [loadVersion, setLoadVersion] = useState(0)
  const [editing, setEditing] = useState<Mountain | null>()
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState<ApiError>()
  const fields = saveError?.fields ?? {}

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    Promise.all([getMountains(signal), getRanges(signal), getClimbers(signal)])
      .then(([mountains, ranges, climbers]) => setCatalog({ mountains, ranges, climbers }))
      .catch((error: unknown) => {
        if (!signal.aborted) {
          setLoadError(error instanceof ApiError ? error.message : 'Не удалось загрузить список')
        }
      })
    return () => controller.abort()
  }, [loadVersion])

  useEffect(() => {
    if (saveError) {
      document.querySelector<HTMLElement>(
        'form[aria-labelledby="mountain-form-title"] :is([aria-invalid="true"], [role="alert"])',
      )?.focus()
    }
  }, [saveError])

  function reload() {
    setCatalog(undefined)
    setLoadError('')
    setLoadVersion((version) => version + 1)
  }

  function openForm(mountain: Mountain | null) {
    setSaveError(undefined)
    setSaved(false)
    setEditing(mountain)
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const firstAscentYear = values.get('firstAscentYear')
    // Пустые числа уходят как null, обязательность проверяет сервер.
    const data: MountainData = {
      name: String(values.get('name')),
      country: String(values.get('country')),
      elevation: Number(values.get('elevation') || NaN),
      lat: Number(values.get('lat') || NaN),
      lon: Number(values.get('lon') || NaN),
      description: String(values.get('description')),
      firstAscentYear: firstAscentYear ? Number(firstAscentYear) : null,
      rangeId: Number(values.get('rangeId') || NaN),
      climberId: values.get('climberId') ? Number(values.get('climberId')) : null,
    }

    setSaving(true)
    setSaveError(undefined)
    try {
      if (editing) await updateMountain(editing.id, data)
      else await createMountain(data)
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
      <section className={styles.panel} aria-labelledby="mountains-title">
        <div className={styles.toolbar}>
          <h2 id="mountains-title">Вершины</h2>
          <button type="button" className={`${styles.button} ${styles.primary}`}
            disabled={!catalog || saving || editing === null} onClick={() => openForm(null)}>
            Добавить
          </button>
        </div>
        {saved && <SavedNotice />}
        <ListStatus count={catalog?.mountains.length} error={loadError} retry={reload} />
        {catalog && catalog.mountains.length > 0 && (
          <div className={styles.tableScroll}>
            <table aria-labelledby="mountains-title">
              <thead>
                <tr>
                  <th scope="col">Название</th>
                  <th scope="col">Высота</th>
                  <th scope="col">Горная система</th>
                  <th scope="col">Первовосходитель</th>
                  <th scope="col">Действия</th>
                </tr>
              </thead>
              <tbody>
                {catalog.mountains.map((mountain) => (
                  <tr key={mountain.id}>
                    <td>{mountain.name}</td>
                    <td className={styles.nowrap}>{mountain.elevation} м</td>
                    <td>{mountain.range.name}</td>
                    <td>{mountain.climber?.name ?? '—'}</td>
                    <td>
                      <button type="button" className={styles.button}
                        disabled={saving || editing?.id === mountain.id}
                        onClick={() => openForm(mountain)}>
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

      {catalog && editing !== undefined && (
        <form key={editing?.id ?? 'new'} className={`${styles.panel} ${styles.form}`}
          onSubmit={save} aria-labelledby="mountain-form-title" noValidate>
          <h2 id="mountain-form-title">{editing ? 'Изменить вершину' : 'Добавить вершину'}</h2>
          {saveError && !saveError.fields && <p className={styles.error} role="alert" tabIndex={-1}>{saveError.message}</p>}
          <fieldset disabled={saving}>
            <Field id="name" label="Название" error={fields.name}>
              <input id="name" name="name" defaultValue={editing?.name} autoFocus required
                aria-invalid={Boolean(fields.name)} aria-describedby={fields.name ? 'name-error' : undefined} />
            </Field>
            <Field id="country" label="Страна" error={fields.country}>
              <input id="country" name="country" defaultValue={editing?.country} required
                aria-invalid={Boolean(fields.country)} aria-describedby={fields.country ? 'country-error' : undefined} />
            </Field>
            <Field id="elevation" label="Высота, м" error={fields.elevation}>
              <input id="elevation" name="elevation" type="number" defaultValue={editing?.elevation} required
                aria-invalid={Boolean(fields.elevation)} aria-describedby={fields.elevation ? 'elevation-error' : undefined} />
            </Field>
            <div className={styles.pair}>
              <Field id="lat" label="Широта" error={fields.lat}>
                <input id="lat" name="lat" type="number" step="any" defaultValue={editing?.lat} required
                  aria-invalid={Boolean(fields.lat)} aria-describedby={fields.lat ? 'lat-error' : undefined} />
              </Field>
              <Field id="lon" label="Долгота" error={fields.lon}>
                <input id="lon" name="lon" type="number" step="any" defaultValue={editing?.lon} required
                  aria-invalid={Boolean(fields.lon)} aria-describedby={fields.lon ? 'lon-error' : undefined} />
              </Field>
            </div>
            <Field id="rangeId" label="Горная система" error={fields.rangeId}>
              <select id="rangeId" name="rangeId" defaultValue={editing?.rangeId ?? ''} required
                aria-invalid={Boolean(fields.rangeId)} aria-describedby={fields.rangeId ? 'rangeId-error' : undefined}>
                <option value="">Выберите горную систему</option>
                {catalog.ranges.map((range) => <option key={range.id} value={range.id}>{range.name}</option>)}
              </select>
            </Field>
            <Field id="climberId" label="Первовосходитель" error={fields.climberId}>
              <select id="climberId" name="climberId" defaultValue={editing?.climberId ?? ''}
                aria-invalid={Boolean(fields.climberId)} aria-describedby={fields.climberId ? 'climberId-error' : undefined}>
                <option value="">— нет данных —</option>
                {catalog.climbers.map((climber) => <option key={climber.id} value={climber.id}>{climber.name}</option>)}
              </select>
            </Field>
            <Field id="firstAscentYear" label="Год первого восхождения" error={fields.firstAscentYear}>
              <input id="firstAscentYear" name="firstAscentYear" type="number" defaultValue={editing?.firstAscentYear ?? ''}
                aria-invalid={Boolean(fields.firstAscentYear)}
                aria-describedby={fields.firstAscentYear ? 'firstAscentYear-error' : undefined} />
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
