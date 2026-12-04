# Registro delle versioni – ApiPRO Fioriture

Tutte le versioni sono **sperimentali** (WebApp di prova, ambiente TEST). Date in formato giorno/mese/anno.

## 0.5.0 – 04/12/2026

Versione concordata con l'Università di Padova (M. Birolo, mail del 03/12 e del 04/12/2026, cc L. Marini).

- **Soglie GDD riviste** (revisione R01 UNIPD, proposta beta): robinia 250/350/450, castagno 750/900/1050,
  tiglio 650/800/950 (prima 350/450/550, 950/1100/1250, 800/950/1100). T base 5 °C e accumulo dal 1° marzo invariati.
  Date mediane in pianura e collina (2006–2025) anticipate di 9–13 giorni (tabella in `docs/PREVISIONI.md`).
- **Colza e girasole**: campo facoltativo «Data di semina» (colza) e «Data di semina / emergenza» (girasole) nella
  segnalazione e nella scheda delle Previsioni. Con la data la previsione usa le soglie UNIPD da semina/emergenza
  (nuovo file notturno `data/gdd_semina.json`); senza data resta il solo calendario. Nuove colonne `data_semina` e
  `data_emergenza` nell'esportazione CSV (migrazione database `0006_semina_emergenza.sql`).
- **Riconoscere le piante e protocollo**: nuova pagina con due foto reali per specie (senza fiori e in fioritura,
  Wikimedia Commons con autore e licenza) e il protocollo di osservazione UNIPD; pulsante «?» nel passo Pianta della
  segnalazione; collegamenti da Inizio e da Info.
- **Forza degli alveari**: 0 = sesto completamente privo di api; classi da 1 a 6 uniformi (1/6 della superficie ciascuna).
  Aiuto sotto la griglia, report PDF ed esportazione CSV (colonna `scala_valori`) aggiornati.
- **Quota**: verificato che il modello non applica ritardi aggiuntivi per la quota (solo temperature ERA5-Land di ogni
  punto); confermati gli avvisi oltre 15 km e 150 m di dislivello. Scala F0–F5 invariata.
- Modello 0.5.0; test sulla serie da semina e sulla stima dell'app.

## 0.4.2 – 21/11/2026
- Richiesta di partecipazione alla forza degli alveari senza il comune; mail più robuste (chiave Brevo ripulita).

## 0.4.1 – 21/11/2026
- Report PDF di ogni stima della forza degli alveari.

## 0.4 – 21/11/2026
- Altre segnalazioni (sciame, moria, calabrone asiatico, altro); forza degli alveari con il metodo dei sesti e codici
  personali; area responsabili con esportazioni CSV.

## 0.3 – 0.3.5 – 21/11/2026
- Soglie GDD UNIPD (20/11/2026) per robinia, castagno e tiglio; veste grafica «Prato» con misuratore; scelta del punto
  sulla mappa con avviso di distanza e quota; layout per tablet e PC; logo ufficiale ApiPRO.

## 0.1 – 20/11/2026
- WebApp di raccolta delle segnalazioni F0–F5 secondo il protocollo, database ed esportazione CSV.
