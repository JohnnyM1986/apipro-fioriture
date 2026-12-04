import type { Species } from '../data/catalog'
import { PLANT_PHOTOS, PLANT_TEXT, type PlantPhoto } from '../data/plantGuide'
import { SpeciesBadge } from './SpeciesBadge'

function Photo({ p, s, label }: { p: PlantPhoto | null | undefined; s: Species; label: string }) {
  return (
    <figure className="pg-photo">
      {p ? (
        <img src={`./${p.file}`} alt={p.alt} loading="lazy" decoding="async" width={800} height={600} />
      ) : (
        <div className="pg-ph" role="img" aria-label={`${label}: foto non ancora disponibile`}>
          <SpeciesBadge s={s} size={64} />
          <small>Foto in arrivo</small>
        </div>
      )}
      <figcaption>
        <b>{label}</b>
        {p && (
          <small className="pg-credit">
            Foto: {p.author} · <a href={p.license_url || p.source} target="_blank" rel="noopener noreferrer">{p.license}</a> ·{' '}
            <a href={p.source} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>
          </small>
        )}
      </figcaption>
    </figure>
  )
}

/** Scheda di riconoscimento: due foto reali (senza fiori e in fioritura) e una breve descrizione. */
export function PlantCard({ s, headingLevel = 2 }: { s: Species; headingLevel?: 2 | 3 }) {
  const ph = PLANT_PHOTOS[s.id]
  const t = PLANT_TEXT[s.id]
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className="pg-card" id={`pianta-${s.id}`}>
      <header className="pg-head">
        <SpeciesBadge s={s} size={44} />
        <div>
          <H>{s.label}</H>
          <small><i>{s.scientific}</i> · {s.habitat}</small>
        </div>
      </header>
      <div className="pg-photos">
        <Photo p={ph?.pianta} s={s} label="Senza fiori" />
        <Photo p={ph?.fiore} s={s} label="In fioritura" />
      </div>
      {t && (
        <dl className="pg-text">
          <dt>Come riconoscerla</dt><dd>{t.leaves}</dd>
          <dt>Il fiore</dt><dd>{t.flowers}</dd>
          <dt>Fioritura</dt><dd>{t.period} (indicativo, in Veneto)</dd>
        </dl>
      )}
    </article>
  )
}
