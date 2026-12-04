// Colza e girasole (release 0.5.0): previsione a gradi giorno dalla data di semina o di emergenza.
// Il modello pubblica ogni notte i gradi giorno giornalieri di ogni punto (data/gdd_semina.json, decimi di grado):
// l'app li somma dalla data indicata nella segnalazione e cerca quando si superano le soglie UNIPD.
// Senza data la specie resta «solo calendario».
import type { SpeciesForecast } from './forecast'

export type SowingKind = 'semina' | 'emergenza'
export interface SowingEntry { date: string; kind: SowingKind }
export type SowingMap = Partial<Record<string, SowingEntry>>

export interface SowingFile {
  season: number
  start: string // AAAA-MM-GG, primo giorno della serie
  known_until: string
  last_real_index: number
  species: Record<string, { base_temp_c: number; start_type: 'sowing' | 'emergence'; F1: number; F3: number; F5: number; validation?: string; source_label?: string }>
  points: Record<string, Record<string, number[]>>
}

/** specie che accettano la data, con l'etichetta del campo */
export const SOWING_SPECIES: Record<string, { label: string; kinds: SowingKind[] }> = {
  colza: { label: 'Data di semina', kinds: ['semina'] },
  girasole: { label: 'Data di semina / emergenza', kinds: ['semina', 'emergenza'] }
}

const KEY = 'apipro.semina'
export const SOWING_EVENT = 'apipro-semina'

export function readSowing(): SowingMap {
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') as SowingMap } catch { return {} }
}

export function writeSowing(speciesId: string, e: SowingEntry | null): SowingMap {
  const m = readSowing()
  if (e) m[speciesId] = e
  else delete m[speciesId]
  try { localStorage.setItem(KEY, JSON.stringify(m)) } catch { /* memoria non disponibile */ }
  window.dispatchEvent(new Event(SOWING_EVENT))
  return m
}

let cache: Promise<SowingFile | null> | null = null
export function loadSowing(): Promise<SowingFile | null> {
  cache ??= fetch('./data/gdd_semina.json', { cache: 'no-cache' })
    .then((r) => (r.ok ? (r.json() as Promise<SowingFile>) : null))
    .catch(() => null)
  return cache
}

const DAY = 86400000
const utc = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return Date.UTC(y, m - 1, d) }

/**
 * Date F1/F3/F5 (giorno dell'anno della stagione) dalla data indicata, oppure null se la data è fuori dalla serie.
 * Le soglie del girasole partono dall'emergenza: con la sola data di semina si somma dalla semina (stima un po' anticipata).
 */
export function sowingForecast(file: SowingFile, pointId: string, speciesId: string, e: SowingEntry): SpeciesForecast | null {
  const sp = file.species[speciesId]
  const ser = file.points[pointId]?.[String(sp?.base_temp_c)]
  if (!sp || !ser) return null
  const i0 = Math.round((utc(e.date) - utc(file.start)) / DAY)
  if (i0 < 0 || i0 >= ser.length - 1) return null
  const seasonStart = Date.UTC(file.season, 0, 1)
  const startMs = utc(file.start)
  const out: SpeciesForecast = { F1: null, F3: null, F5: null, phase_today: null }
  let cum = 0
  let ph = 0
  const phases = ['F1', 'F3', 'F5'] as const
  for (let i = i0 + 1; i < ser.length && ph < 3; i++) {
    cum += ser[i] / 10
    while (ph < 3 && cum >= sp[phases[ph]]) {
      const d = Math.round((startMs + i * DAY - seasonStart) / DAY) + 1
      out[phases[ph]] = { p10: d, p50: d, p90: d, n: 0, fixed: i <= file.last_real_index }
      ph++
    }
  }
  return out.F1 ? out : null
}

/** Controllo della data inserita (vale anche per la segnalazione). */
export function sowingError(date: string, observedOn: string | null, today: string): string | null {
  if (!date) return null
  if (date > today) return 'La data non può essere futura.'
  if (observedOn && date > observedOn) return "La data non può essere successiva all'osservazione."
  if (observedOn && utc(observedOn) - utc(date) > 460 * DAY) return 'La data è troppo lontana dall\'osservazione (più di 15 mesi).'
  return null
}
