# Previsioni di fioritura – fase 2 (release 0.5.0, versione sperimentale)

Questo documento descrive il modello che calcola, ogni notte, quando sono attese le fioriture delle specie
di interesse apistico nei punti di riferimento del Veneto. È la base della schermata **Previsioni** della WebApp.

## Schema in breve

| | Cosa | Da dove | Ogni quanto |
|---|---|---|---|
| **Quando** | data attesa di inizio (F1), piena (F3) e fine (F5) fioritura | gradi giorno da temperature Open-Meteo (ERA5-Land + previsioni a 16 giorni) | ogni notte, GitHub Actions |
| **Dove** (fase 4) | superfici delle specie (carta forestale, colture, NDVI) | mappe statiche preparate a parte (anche con Google Earth Engine) | una volta l'anno |

L'app **non** interroga Google Earth Engine: le previsioni sono un file statico (`data/predictions.json`)
pubblicato insieme alla WebApp.

## Il modello a gradi giorno

1. **Temperatura media giornaliera**: `Tmedia = (Tmax + Tmin) / 2` per ogni punto, dati ERA5-Land tramite Open-Meteo.
   La quota è già considerata: Open-Meteo riporta la temperatura alla quota del punto con un modello del terreno a 90 m.
   **Nessuna correzione aggiuntiva per la quota** (giorni ogni 100 m): verificato il 04/12/2026 che il modello non ne applica
   (il campo `elevation_covariate` di `config/species.yaml` è solo informativo e non viene letto dal codice; il gradiente
   di quota in `hindcast.md` è un controllo, non una correzione). Scelta confermata da UNIPD (mail del 03/12/2026).
2. **Gradi giorno**: `GDD = max(Tmedia − Tbase, 0)`, con `Tbase = 5 °C` (come lo script GEE V1), accumulati dal 1° gennaio
   (dal 1° marzo per le specie con soglie UNIPD, vedi sotto).
3. **Calibrazione inversa** (dalla letteratura): per ogni specie si prendono le date indicate dalla letteratura
   (F1 = inizio della finestra, F5 = fine, F3 = metà; oppure le date medie fornite dal partner scientifico, campo
   `reference_dates` in `config/species.yaml`) e si calcolano i gradi giorno accumulati a quelle date in ogni anno
   1991–2020 e in ogni punto della zona di calibrazione. La **soglia** di ogni fase è la mediana di questi valori.
4. **Previsione**: si accumulano i gradi giorno osservati e previsti (16 giorni) e si prosegue con il meteo di ciascuno
   dei **20 anni precedenti** la stagione ("anni analoghi"). Si ottengono fino a 20 date possibili: la **mediana** è la
   data attesa, il **10°–90° percentile** il margine mostrato nella barra. Con gli anni 1991–2020 la verifica a ritroso
   mostrava previsioni di gennaio in ritardo di circa 10 giorni sul 2024–2025 (clima più caldo): con gli ultimi 20 anni
   il ritardo scende a circa 7 giorni [DA VERIFICARE con UNIPD la scelta del periodo].
5. **Specie "solo calendario"** (colza, girasole, edera, astro marino): dipendono da semina, gestione o hanno fioritura
   autunnale; si mostra la finestra di letteratura senza margine statistico. Dalla 0.5.0 colza e girasole passano ai
   gradi giorno se l'utente indica la data di semina o di emergenza (vedi sotto).

## Release 0.5.0 (04/12/2026): soglie UNIPD riviste, semina ed emergenza

### Nuove soglie (revisione R01, M. Birolo, mail del 03/12/2026)

File `APIPRO_WP3_Att8_Parametri_modello_fioriture_UNIPD_R01_2026-12-03.xlsx`, foglio REVISIONE_GDD: proposta beta da
letteratura e bollettini (IPHEN, report FVG, Veneto Agricoltura), parametri **non validati**. T base 5 °C e accumulo dal
1° marzo invariati. Le altre specie non cambiano.

| Specie | GDD F1 / F3 / F5 fino alla 0.4.2 | GDD F1 / F3 / F5 dalla 0.5.0 |
|---|---|---|
| Robinia | 350 / 450 / 550 | **250 / 350 / 450** |
| Castagno | 950 / 1100 / 1250 | **750 / 900 / 1050** |
| Tiglio | 800 / 950 / 1100 | **650 / 800 / 950** |

Date mediane (giorno/mese) nei 17 punti di pianura e collina, anni 2006–2025, meteo reale ERA5-Land
(`model/output/hindcast.md`, sezione «Soglie UNIPD (nuove e precedenti)»):

| Specie | Fase | 0.4.1 | 0.5.0 | Differenza |
|---|---|---|---|---|
| Robinia | F1 inizio | 05/05 | 23/04 | −12 giorni |
| Robinia | F3 piena | 14/05 | 05/05 | −9 giorni |
| Robinia | F5 fine | 23/05 | 14/05 | −9 giorni |
| Castagno | F1 inizio | 20/06 | 07/06 | **−13 giorni** |
| Castagno | F3 piena | 29/06 | 17/06 | −12 giorni |
| Castagno | F5 fine | 07/07 | 26/06 | −11 giorni |
| Tiglio | F1 inizio | 10/06 | 31/05 | −10 giorni |
| Tiglio | F3 piena | 20/06 | 10/06 | −10 giorni |
| Tiglio | F5 fine | 29/06 | 20/06 | −9 giorni |

L'anticipo è quello atteso da UNIPD (9–12 giorni); solo l'inizio del castagno anticipa di 13 giorni, un giorno oltre.
Le soglie precedenti restano in `config/species.yaml` (`partner_thresholds_previous`) solo per questo confronto.

### Colza e girasole: data di semina o di emergenza (facoltativa)

- Nella segnalazione di colza compare il campo facoltativo **Data di semina**; per il girasole **Data di semina /
  emergenza**, con la scelta tra le due (sono due informazioni distinte, salvate in colonne diverse:
  `sowing_date`, `emergence_date`; nell'esportazione CSV `data_semina`, `data_emergenza`).
- Con la data, la scheda della specie in Previsioni lascia il «solo calendario» e usa le soglie UNIPD: colza T base 4 °C,
  1050 / 1188 / 1350 GDD dalla semina; girasole T base 6 °C, 720 / 817 / 930 GDD dall'emergenza. Se per il girasole si
  conosce solo la semina, si somma dalla semina e la data risulta un po' anticipata [DA VERIFICARE con UNIPD].
  La data si può indicare anche direttamente dalla scheda in Previsioni («Calcola la stima»); resta salvata sul dispositivo.
- Come funziona: ogni notte il modello pubblica `data/gdd_semina.json` (circa 80 KB, caricato solo quando serve) con i
  gradi giorno giornalieri di ogni punto, per T base 4 e 6 °C, dal 1° agosto dell'anno prima al 31 ottobre della stagione:
  meteo reale e previsione a 16 giorni, poi la media degli stessi giorni nei 20 anni precedenti. L'app somma dalla data
  indicata e mostra quando si superano le soglie (data indicativa, senza margine). Senza data la specie resta a calendario.
- Esempio a Treviso: colza seminata il 15/09/2026 → F1 18/04, F3 02/05, F5 16/05 (2027); girasole emerso il 20/04/2027 →
  F1 22/06, F3 28/06, F5 04/07. Le soglie sono «PARZIALI» (una cultivar specifica): da verificare con le segnalazioni.

## Soglie UNIPD (release 0.3, 21/11/2026 – sostituite nella 0.5.0)

Il 20/11/2026 UNIPD (M. Birolo, cc L. Marini) ha fornito il file `ApiPRO_GDD_5specie.xlsx` con le soglie in gradi giorno
per F1/F3/F5 di 5 specie, adattate alle fasi del protocollo. Sono **stime di letteratura per un test preliminare**
(validazione "TEST SOLTANTO" o "PARZIALE"), salvate in `config/species.yaml` (campo `partner_thresholds`, con fonte).

| Specie | T base | Accumulo dal | GDD F1 / F3 / F5 | Uso nel modello |
|---|---|---|---|---|
| Robinia | 5 °C | 1° marzo | 350 / 450 / 550 | **attivo** (`threshold_source: partner`) |
| Castagno | 5 °C | 1° marzo | 950 / 1100 / 1250 | **attivo** |
| Tiglio | 5 °C | 1° marzo | 800 / 950 / 1100 | **attivo** |
| Colza | 4 °C | semina | 1050 / 1188 / 1350 | salvato, non usato: serve la data di semina reale |
| Girasole | 6 °C | emergenza | 720 / 817 / 930 | salvato, non usato: serve la data di emergenza reale |

Per robinia, castagno e tiglio la previsione usa ora le soglie UNIPD al posto della calibrazione inversa; per le altre specie
resta la calibrazione inversa dalla finestra di letteratura. Colza e girasole restano "solo calendario" finché l'app non
raccoglie semina/emergenza (proposta: campo facoltativo nella segnalazione, fase 3 [DA VERIFICARE con UNIPD]).
La verifica a ritroso (`model/output/hindcast.md`) contiene il confronto tra le due serie di soglie:

| Specie | Soglie | F1 | F3 | F5 |
|---|---|---|---|---|
| Robinia | UNIPD 20/11 (0.3–0.4.2) | 05/05 | 14/05 | 23/05 |
| Robinia | letteratura (0.2) | 30/03 | 28/04 | 29/05 |
| Castagno | UNIPD 20/11 (0.3–0.4.2) | 20/06 | 29/06 | 07/07 |
| Castagno | letteratura (0.2) | 30/05 | 13/06 | 28/06 |
| Tiglio | UNIPD 20/11 (0.3–0.4.2) | 10/06 | 20/06 | 29/06 |
| Tiglio | letteratura (0.2) | 28/04 | 13/06 | 28/07 |

Date mediane nei punti di pianura e collina, anni 2006–2025, meteo reale ERA5-Land. Con le soglie UNIPD le fasi sono più
brevi e realistiche; l'inizio fioritura della robinia (inizio maggio) e del castagno (20 giugno) in pianura e collina risulta
però più tardivo delle date abituali in Veneto. UNIPD ha quindi rivisto le soglie il 03/12/2026: vedi «Release 0.5.0».

## Punti di riferimento

26 punti in `config/points.yaml`: capoluoghi, fascia pedemontana, colli, montagna, laguna e delta, più le postazioni di
campionamento ApiPRO note. Ogni specie è calibrata nelle zone in cui la finestra di letteratura è valida
(`calibration_zones`: di norma pianura e collina; rododendro in montagna; limonio e astro marino in laguna).
Nell'app l'utente sceglie il punto o usa "Vicino a me" (punto più vicino). [DA VERIFICARE] infittire la rete dopo la validazione.

## Verifica a ritroso

`python model/run.py hindcast` calcola, per il 2024 e il 2025, la data che il modello avrebbe previsto il 15/01,
il 01/03, il 01/04 e il 01/05 e la confronta con la data ottenuta a fine stagione con il meteo reale.
Misura quindi **quanto la previsione si avvicina alla data finale man mano che la stagione avanza**, non l'errore
rispetto alle fioriture osservate, che si potrà calcolare solo con le segnalazioni (fase 3).
Risultati in `model/output/hindcast.md`. Controllo aggiuntivo: ritardo dell'inizio fioritura del castagno con la quota,
confrontato con il valore di letteratura (+1 giorno ogni 40 m, Att. 8 v2 [7]).

## Esecuzione

| Workflow | Quando | Cosa fa |
|---|---|---|
| `model-history.yml` | ogni 3 ore finché lo storico non è completo, e a ogni modifica di modello o configurazione | scarica lo storico 1991–2025 (riprende da dove si era fermato, per il limite giornaliero del piano gratuito), calcola soglie e verifica, salva in `model/data` e `model/output` |
| `deploy-pages.yml` | ogni notte alle 03:30 e a ogni modifica | scarica il meteo dell'anno in corso e le previsioni, calcola `predictions.json`, ricompila e pubblica la WebApp |

In locale: `pip install -r model/requirements.txt`, poi `python model/run.py fetch-history | calibrate | hindcast | forecast`.
Test: `python -m pytest model/tests`.

## Primi risultati (20/11/2026)

- Previsione emessa il 15 gennaio: errore medio sulla piena fioritura di circa 7 giorni (castagno, tiglio) e 8–12 giorni
  (robinia, tarassaco, rododendro), sempre in ritardo rispetto alla data finale (2024 e 2025 più caldi della media).
- Previsione emessa il 1° aprile: errore medio 3,5–6 giorni; la data finale cade nel margine nell'88–93% dei casi.
- Quota: con le sole temperature di ogni punto l'inizio fioritura ritarda di 4–5 giorni ogni 100 m (punti fino a 1100 m),
  circa il doppio del valore di letteratura per il castagno (2,5 giorni ogni 100 m). È un effetto delle temperature, non
  una correzione: UNIPD (03/12/2026) chiede di non aggiungere correzioni altimetriche; si rivaluterà con le segnalazioni.
- Le finestre di letteratura ampie producono fasi lunghe (es. robinia: fine fioritura a inizio giugno in collina):
  servono le date medie per il Veneto.

## Schermata Previsioni (release 0.3.1)

- Filtro per gruppi [DA VERIFICARE con UNIPD]: **Alberi** = robinia, castagno, tiglio, amorfa, rododendro, edera;
  **Prati e campi** = tarassaco, colza, girasole, limonio, astro marino.
- Barra della stagione da marzo a settembre e misuratore a 5 tacchette della fase attesa oggi
  (F0 = 0, F1 = 1, F2 = 3, F3 = 4, F4 = 2, F5 = 0). Il modello non distingue F1 e F2: la divisione serve solo al
  misuratore. Dettagli in [GRAFICA.md](GRAFICA.md).

## Scelta del punto e avviso di quota (release 0.3.2)

- In Previsioni si può scegliere il punto con **Usa la mia posizione** (GPS), **Scegli sulla mappa** oppure toccando
  uno dei **luoghi salvati**. Le date restano quelle della **postazione più vicina**: il modello non calcola il punto scelto.
- L'app mostra quale postazione usa, a quanti km e a che quota rispetto al punto scelto. La quota del punto viene chiesta
  a Open-Meteo (`/v1/elevation`, modello del terreno di circa 90 m): si inviano solo le coordinate, nulla viene salvato
  sui server del progetto. Senza rete resta solo l'indicazione della distanza.
- Avviso se la differenza di quota è almeno **150 m** («qui la fioritura può arrivare più tardi / prima») oppure se il
  punto è a più di **15 km** dalla postazione («date solo indicative»). Soglie confermate da UNIPD il 03/12/2026.
- Scegliendo una postazione dall'elenco, il punto scelto e l'avviso spariscono.
- Prossimi passi (con le segnalazioni): previsioni calcolate sui luoghi salvati, senza rendere pubbliche le posizioni
  degli apiari. Nessuna correzione delle date per la quota oltre alle temperature (UNIPD, 03/12/2026).

## Limiti noti e punti da validare con UNIPD

- Le finestre di letteratura sono ampie e riferite in parte all'Italia intera: le soglie vanno affinate con le
  **date medie F1/F3/F5 per il Veneto** fornite dal partner scientifico [DA VERIFICARE].
- Tarassaco: la finestra parte a febbraio, la soglia F1 risulta quasi nulla; serve un criterio diverso (fioritura
  quasi continua, influenzata dagli sfalci) [DA VERIFICARE].
- Temperatura base unica a 5 °C per tutte le specie [DA VERIFICARE per specie].
- Nessun effetto del freddo invernale (vernalizzazione) né del fotoperiodo: possibile estensione con i modelli di pyPhenology.
- Dati meteo Open-Meteo: piano gratuito per uso non commerciale, attribuzione CC BY 4.0 [DA VERIFICARE formalmente].
- Fase 3: ricalibrazione con le segnalazioni F1/F3/F5 (aggiornamento delle soglie per specie e zona, registro delle versioni con errore medio in giorni).
