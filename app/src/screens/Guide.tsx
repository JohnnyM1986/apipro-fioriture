import { useEffect, type ReactNode } from 'react'
import { PHASES, SPECIES, GROUPS } from '../data/catalog'
import { PlantCard } from '../components/PlantCard'
import { PhaseIcon } from '../components/PhaseIcon'

/**
 * Pagina «Riconoscere le piante e protocollo» (release 0.5.0).
 * Protocollo: testo del documento UNIPD «ApiPRO_WP3_ProtocolloMonitoraggioFenologico» (M. Birolo), riassunto.
 */
export function Guide({ focus, badge, onReport }: { focus?: string | null; badge?: ReactNode; onReport: () => void }) {
  useEffect(() => {
    if (!focus) return
    const el = document.getElementById(`pianta-${focus}`)
    if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 60)
  }, [focus])

  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section className="guide">
      <div className="page-head"><h1>Riconoscere le piante</h1>{badge}</div>
      <p className="lead">
        Le 11 piante del monitoraggio, ognuna con una foto senza fiori e una in fioritura. Segnala solo quelle che riconosci
        con sicurezza: non devi cercarle tutte. In fondo trovi il protocollo di osservazione.
      </p>

      <nav className="pg-jump" aria-label="Vai alla pianta">
        {SPECIES.map((s) => <button key={s.id} className="chip" onClick={() => jump(`pianta-${s.id}`)}>{s.label}</button>)}
        <button className="chip pg-jump-proto" onClick={() => jump('protocollo')}>Protocollo</button>
      </nav>

      {GROUPS.map((g) => (
        <div key={g.id}>
          <h2 className="pg-group">{g.label}</h2>
          <div className="pg-list">
            {SPECIES.filter((s) => s.group === g.id).map((s) => <PlantCard key={s.id} s={s} headingLevel={3} />)}
          </div>
        </div>
      ))}

      <article className="proto card" id="protocollo">
        <h2>Protocollo di osservazione delle fioriture</h2>
        <p className="fc-small">Dal protocollo ApiPRO (WP3) dell'Università di Padova, Dipartimento DAFNAE.</p>

        <h3>Obiettivo</h3>
        <p>
          Conoscere quando iniziano, come evolvono e quando terminano le fioriture delle principali piante di interesse
          per le api nelle diverse zone del Veneto. Partecipare è semplice: segnala soltanto le piante che conosci e che
          osservi nei luoghi che frequenti, senza spostarti apposta e senza impegni continuativi.
        </p>

        <h3>Che cosa osservare</h3>
        <p>
          Guarda lo stato dei fiori aperti nella zona scelta: un campo, un prato, un tratto di siepe o un gruppo di alberi.
          Considera l'aspetto generale dell'area, non un singolo fiore: non serve contare i fiori o misurare la superficie.
          Se possibile osserva sempre lo stesso gruppo di piante ed evita una pianta isolata se vicino c'è un gruppo della
          stessa specie. Per il tarassaco considera il prato nel suo insieme; per colza e girasole il campo.
        </p>

        <h3>Come riconoscere la fase della fioritura</h3>
        <p>Scegli la descrizione che più si avvicina a ciò che vedi. Non occorre stimare percentuali esatte.</p>
        <ul className="proto-phases">
          {PHASES.map((p) => (
            <li key={p.code}>
              <PhaseIcon code={p.code} size={56} />
              <span><b>{p.code} · {p.label}</b><small>{p.definition}</small></span>
            </li>
          ))}
        </ul>
        <p>Se non sai distinguere con sicurezza la fase o la specie, aspetta la visita successiva: è meglio non inviare una segnalazione incerta.</p>

        <h3>Come inviare una segnalazione</h3>
        <ol>
          <li>Indica il luogo delle piante osservate (un luogo già usato o uno nuovo).</li>
          <li>Scegli la pianta che hai riconosciuto.</li>
          <li>Scegli la fase della fioritura tra le sei descrizioni.</li>
          <li>Indica il giorno in cui hai visto le piante e invia.</li>
        </ol>
        <p>
          La foto è facoltativa. Se compili più tardi, indica la data reale dell'osservazione e il luogo delle piante, non
          quello in cui ti trovi mentre compili. Per colza e girasole puoi aggiungere, se la conosci, la data di semina
          (o di emergenza per il girasole).
        </p>

        <h3>Quando e quanto spesso</h3>
        <p>
          Basta anche una sola segnalazione. Se torni spesso nello stesso luogo è utile aggiornare lo stato ogni 5–7 giorni,
          quando possibile. Non devi rilevare tutte le fasi: puoi segnalare, per esempio, direttamente la piena fioritura.
        </p>
        <p>
          Se una fioritura finisce all'improvviso per uno sfalcio, una raccolta o la rimozione della vegetazione, non
          considerarla una normale fine fioritura: scrivilo nelle note ed evita di indicare F5 solo per questo.
        </p>

        <h3>Due modi per partecipare</h3>
        <p>
          <b>Segnalazione occasionale</b>: quando noti una fioritura, comunichi il suo stato anche se non tornerai in quel luogo.{' '}
          <b>Osservazione abituale</b>: se frequenti regolarmente un luogo (vicino a casa, a un apiario, in un bosco o lungo
          un percorso) puoi salvarlo e segnalare come cambia la fioritura nel tempo.
        </p>
        <p>
          Non serve possedere il terreno o avere un apiario vicino. Osserva da luoghi accessibili in sicurezza, senza entrare
          in proprietà private senza autorizzazione.
        </p>
        <button className="btn" onClick={onReport}>Segnala una fioritura</button>
      </article>

      <p className="fc-small pg-foot">
        Foto da Wikimedia Commons con licenza libera: autore e licenza sotto ogni foto. Le descrizioni per il riconoscimento
        sono una prima versione del progetto ApiPRO.
      </p>
    </section>
  )
}
