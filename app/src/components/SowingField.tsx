import { SOWING_SPECIES, type SowingEntry, type SowingKind } from '../lib/sowing'

/**
 * Campo facoltativo per colza (data di semina) e girasole (data di semina oppure di emergenza: due informazioni distinte).
 * Usato nella segnalazione e nella scheda delle previsioni.
 */
export function SowingField({ speciesId, value, onChange, max, min }: {
  speciesId: string
  value: SowingEntry | null
  onChange: (v: SowingEntry | null) => void
  max: string
  min?: string
}) {
  const conf = SOWING_SPECIES[speciesId]
  if (!conf) return null
  const kind: SowingKind = value?.kind ?? conf.kinds[0]
  const id = `sow-${speciesId}`
  return (
    <div className="sow-field">
      <label htmlFor={id}><b>{conf.label}</b> <small>(facoltativa)</small></label>
      {conf.kinds.length > 1 && (
        <div className="seg seg2" role="radiogroup" aria-label="Tipo di data">
          {conf.kinds.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} className={kind === k ? 'on' : ''}
              onClick={() => onChange(value ? { ...value, kind: k } : { date: '', kind: k })}>
              {k === 'semina' ? 'Semina' : 'Emergenza'}
            </button>
          ))}
        </div>
      )}
      <div className="sow-row">
        <input id={id} className="full" type="date" value={value?.date ?? ''} max={max} min={min}
          onChange={(e) => onChange(e.target.value ? { date: e.target.value, kind } : conf.kinds.length > 1 && value ? { date: '', kind } : null)} />
        {value?.date && <button type="button" className="btn link" onClick={() => onChange(null)}>Cancella</button>}
      </div>
      <p className="hint">
        {speciesId === 'colza'
          ? 'Se conosci il giorno di semina del campo, la previsione passa dal solo calendario ai gradi giorno (soglie dell\'Università di Padova).'
          : 'Emergenza = quando le piantine spuntano dal terreno. Se la conosci è più precisa; altrimenti va bene la data di semina.'}
      </p>
    </div>
  )
}
