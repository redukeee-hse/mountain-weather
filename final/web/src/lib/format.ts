/** 8849 → «8 849 м» */
export function formatElevation(value: number): string {
  return `${value.toLocaleString('ru-RU')} м`
}

/** −12° (настоящий минус, а не дефис) */
export function formatTemp(value: number): string {
  return `${value < 0 ? '−' : ''}${Math.abs(value)}°`
}

/** pluralize(5, ['вершина', 'вершины', 'вершин']) → «5 вершин» */
export function pluralize(n: number, [one, few, many]: [string, string, string]): string {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`
  return `${n} ${many}`
}

/** 1919–2008 или «род. 1932» */
export function formatLifeYears(birthYear: number, deathYear: number | null): string {
  return deathYear ? `${birthYear}–${deathYear}` : `род. ${birthYear}`
}
