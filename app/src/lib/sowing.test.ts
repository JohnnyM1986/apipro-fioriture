import { describe, expect, it } from 'vitest'
import { sowingError, sowingForecast, type SowingFile } from './sowing'

// serie finta: 10 gradi giorno al giorno (100 decimi) dal 1° agosto 2026 al 31 ottobre 2027
const n = 457
const file: SowingFile = {
  season: 2027,
  start: '2026-08-01',
  known_until: '2026-12-19',
  last_real_index: 140,
  species: { colza: { base_temp_c: 4, start_type: 'sowing', F1: 1050, F3: 1188, F5: 1350 } },
  points: { treviso: { '4': Array(n).fill(100) } }
}

describe('previsione dalla data di semina', () => {
  it('somma dal giorno dopo la semina e trova le tre fasi', () => {
    const f = sowingForecast(file, 'treviso', 'colza', { date: '2027-01-01', kind: 'semina' })!
    // 1050 GDD = 105 giorni dopo il 1° gennaio → giorno 106 dell'anno
    expect(f.F1!.p50).toBe(106)
    expect(f.F3!.p50).toBe(1 + Math.ceil(1188 / 10))
    expect(f.F5!.p50).toBe(136)
    expect(f.F1!.fixed).toBe(false)
  })
  it('data fuori dalla serie o punto mancante: nessuna stima', () => {
    expect(sowingForecast(file, 'treviso', 'colza', { date: '2026-05-01', kind: 'semina' })).toBeNull()
    expect(sowingForecast(file, 'padova', 'colza', { date: '2026-10-01', kind: 'semina' })).toBeNull()
  })
  it('controlla la data inserita', () => {
    expect(sowingError('2027-05-02', '2027-05-01', '2027-05-10')).toMatch(/successiva/)
    expect(sowingError('2027-06-01', null, '2027-05-10')).toMatch(/futura/)
    expect(sowingError('2025-01-01', '2027-05-01', '2027-05-10')).toMatch(/lontana/)
    expect(sowingError('2026-10-01', '2027-05-01', '2027-05-10')).toBeNull()
  })
})
