<p align="center"><img src="docs/img/apipro-logo.png" width="240" alt="ApiPro"></p>

# ApiPRO Fioriture

**Segnala e prevedi le fioriture di interesse apistico in Veneto.**
WebApp di *citizen science* del progetto **ApiPRO** (PEI-AGRI, CSR Veneto 2023–2027): apicoltori e cittadini segnalano le fasi di fioritura delle principali piante mellifere; le segnalazioni alimentano un modello che prevede inizio, piena fioritura e fine nelle diverse zone della regione e si ricalibra con i dati raccolti.

[![Pubblica WebApp (test)](https://github.com/JohnnyM1986/apipro-fioriture/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/JohnnyM1986/apipro-fioriture/actions/workflows/deploy-pages.yml)
![Release](https://img.shields.io/badge/release-0.5.0%20sperimentale-f2b632)
![Licenza](https://img.shields.io/badge/licenza-MIT-2f6b3a)

👉 **Versione di prova:** https://johnnym1986.github.io/apipro-fioriture/
<sub>Collegata al database di TEST: i dati inseriti durante la prova possono essere azzerati.</sub>

---

## Indice

- [Come funziona](#come-funziona)
- [Partecipare](#partecipare)
- [Novità della release 0.5.0](#novità-della-release-050)
- [Novità della release 0.4](#novità-della-release-04)
- [Veste grafica (release 0.3.1)](#veste-grafica-release-031)
- [Funzioni della release 0.1](#funzioni-della-release-01)
- [Le 11 piante e la scala F0–F5](#le-11-piante-e-la-scala-f0f5)
- [Architettura](#architettura)
- [Piano di sviluppo](#piano-di-sviluppo)
- [Dati e riservatezza](#dati-e-riservatezza)
- [Struttura del repository](#struttura-del-repository)
- [Sviluppo locale](#sviluppo-locale)
- [Crediti, fonti e licenza](#crediti-fonti-e-licenza)

## Come funziona

![Flusso dei dati e fasi di sviluppo](docs/img/schema.png)

1. Le persone segnalano dal telefono **cosa vedono**: pianta, fase della fioritura (F0–F5), luogo e data.
2. Le segnalazioni finiscono in un archivio, esportabile in CSV dai responsabili del progetto per le elaborazioni scientifiche.
3. Il modello unisce le **finestre di fioritura di letteratura** con il **meteo e la quota reali** e stima quando ogni specie fiorirà in un punto del Veneto.
4. Ogni settimana confronta le previsioni con le segnalazioni e **si ricalibra**: all'inizio pesa la letteratura, con il tempo pesano sempre più i dati osservati in Veneto.

## Partecipare

Partecipare è semplice e non richiede registrazione:

- segnala **solo le piante che riconosci con sicurezza** e che vedi nei luoghi che frequenti;
- guarda l'**aspetto generale** del gruppo di piante (un campo, un prato, una siepe, un gruppo di alberi), non un singolo fiore;
- se torni spesso nello stesso luogo, aggiorna la fase **ogni 5–7 giorni**;
- indica la posizione **delle piante**, non quella in cui ti trovi mentre compili;
- se la fioritura finisce per **sfalcio, raccolta o rimozione**, scrivilo nelle note e non indicare F5 solo per questo;
- osserva solo da luoghi accessibili in sicurezza, senza entrare in proprietà private.

## Novità della release 0.5.0

<p align="center">
  <img src="docs/img/riconoscere_piante.png" width="200" alt="Riconoscere le piante">
  <img src="docs/img/semina_colza.png" width="200" alt="Colza: data di semina facoltativa">
</p>

Versione sperimentale concordata con l'Università di Padova (M. Birolo, mail del 03 e 04/12/2026):

- **Previsioni più precoci per acacia, castagno e tiglio**: nuove soglie in gradi giorno (robinia 250/350/450, castagno
  750/900/1050, tiglio 650/800/950). Le date medie in pianura e collina anticipano di 9–13 giorni.
- **Colza e girasole**: campo facoltativo **data di semina** (colza) e **data di semina / emergenza** (girasole). Con la
  data la previsione passa dal solo calendario ai gradi giorno; la data è anche nell'esportazione CSV.
- **Riconoscere le piante**: nuova pagina con due foto reali per ognuna delle 11 piante (senza fiori e in fioritura, con
  autore e licenza) e il protocollo di osservazione completo; nella segnalazione il pulsante **?** apre la scheda della pianta.
- **Forza degli alveari**: lo 0 vale solo per il sesto completamente privo di api; le classi da 1 a 6 hanno tutte la
  stessa ampiezza (1/6 della superficie). Aggiornati aiuto, report PDF ed esportazione.
- Confermati: scala F0–F5, avviso di precisione oltre 15 km o 150 m di dislivello, nessuna correzione aggiuntiva per la quota.

Dettagli in [docs/NOVITA_0.5.md](docs/NOVITA_0.5.md), [docs/PREVISIONI.md](docs/PREVISIONI.md) e [CHANGELOG.md](CHANGELOG.md).

## Novità della release 0.4

<p align="center">
  <img src="docs/img/segnala_scelta.png" width="200" alt="Cosa vuoi segnalare?">
  <img src="docs/img/forza_griglia.png" width="200" alt="Forza degli alveari: griglia dei sesti">
</p>

- **Altre segnalazioni**: oltre alle fioriture si possono segnalare sciami, morie o spopolamenti, il calabrone asiatico
  o altri eventi (tipo, luogo, data, note; anonime, senza foto).
- **Forza degli alveari** (Att.12): stima a vista con il metodo dei sesti. L'app raddrizza la foto del favo, la divide in
  6 sesti (3 colonne × 2 righe) e l'apicoltore indica da 0 (nessuna ape) a 6 (tutto coperto) la copertura di ogni sesto. **Le foto non vengono salvate**:
  sul database vanno solo i valori. Accesso con **codice personale** chiesto dall'app e approvato dai responsabili, con
  mail automatiche (Brevo). Ogni stima si può **scaricare in PDF** (0.4.1) da conservare.
- **Area responsabili**: richieste, codici degli apicoltori, esportazioni CSV di fioriture, forza e altre segnalazioni.

Dettagli e configurazione in [docs/FORZA_E_SEGNALAZIONI.md](docs/FORZA_E_SEGNALAZIONI.md).

## Veste grafica (release 0.3.1)

<p align="center">
  <img src="docs/img/grafica_A_inizio.png" width="220" alt="Inizio: cosa fiorisce intorno a te">
  <img src="docs/img/grafica_A_previsioni.png" width="220" alt="Previsioni per Crocetta del Montello">
  <img src="docs/img/grafica_A_fase.png" width="220" alt="Segnala: scelta della fase">
</p>

<p align="center">
  <img src="docs/img/grafica_A_pc_inizio.png" width="440" alt="Inizio su PC">
  <img src="docs/img/grafica_A_pc_previsioni.png" width="440" alt="Previsioni su PC">
</p>

Veste «Prato» (proposta A) con il misuratore a tacchette della proposta B, adatta a telefono, tablet e PC (su PC menu in alto e mappe grandi): fondo color carta, card bianche,
titoli in Bitter, pulsante «+» ocra al centro della barra in basso. Colori, font e componenti in
[docs/GRAFICA.md](docs/GRAFICA.md). *Schermate con data simulata 12/05/2027.*

## Funzioni della release 0.1

<p align="center">
  <img src="docs/img/home.jpg" width="180" alt="Schermata iniziale">
  <img src="docs/img/luogo.jpg" width="180" alt="Scelta del luogo">
  <img src="docs/img/fase.jpg" width="180" alt="Scelta della fase F0-F5">
  <img src="docs/img/conferma.jpg" width="180" alt="Riepilogo e invio">
  <img src="docs/img/mie_osservazioni.jpg" width="180" alt="Le mie osservazioni">
</p>

| Funzione | Dettaglio |
|---|---|
| Segnalazione in 6 passi | Luogo → Pianta → Fase → Data → Foto e note → Conferma. Obiettivo: 30–60 secondi con un luogo già salvato |
| Posizione | GPS (solo dopo autorizzazione), tocco sulla mappa o ricerca della località |
| Luoghi abituali | Apiari, boschi, appezzamenti o percorsi salvati e riusati senza reinserire le coordinate; possibili anche segnalazioni occasionali |
| Le mie osservazioni | Elenco delle proprie segnalazioni con correzione ed eliminazione |
| Controlli indispensabili | Luogo, pianta, fase e data valida (non futura): senza questi l'invio non è possibile |
| Avvisi facoltativi | Possibile duplicato (stessa pianta e data entro 50 m) e fase regressiva rispetto alla visita precedente; non bloccano l'invio |
| Foto | Facoltativa, ridotta prima dell'invio, conservata in archivio privato |
| Esportazione CSV | Archivio completo, una riga per osservazione, nessun dato personale (solo responsabili del progetto) |
| App installabile | PWA: si aggiunge alla schermata del telefono come un'app, senza store |

## Le 11 piante e la scala F0–F5

| Pianta | Nome scientifico | Dove si incontra |
|---|---|---|
| Acacia (robinia) | *Robinia pseudoacacia* | Boschi e gruppi di alberi |
| Castagno | *Castanea sativa* | Castagneti e gruppi di alberi |
| Tiglio | *Tilia* spp. | Filari e gruppi di alberi |
| Colza | *Brassica napus* | Campi coltivati |
| Girasole | *Helianthus annuus* | Campi coltivati |
| Tarassaco | *Taraxacum officinale* agg. | Prati e superfici erbose |
| Amorfa | *Amorpha fruticosa* | Siepi e popolamenti spontanei |
| Edera | *Hedera helix* | Su alberi, siepi e muri |
| Rododendro | *Rhododendron* spp. | Aree montane e popolamenti di quota |
| Limonio (fiorella di barena) | *Limonium narbonense* | Barena |
| Astro marino | *Tripolium pannonicum* | Barena |

| Fase | Come appare | Cosa significa |
|---|---|---|
| F0 | Non ancora in fiore | Non si vedono fiori aperti |
| F1 | Primi fiori aperti | Sono comparsi i primi fiori, ancora pochi |
| F2 | Fioritura in aumento | I fiori aperti diventano più numerosi |
| F3 | Piena fioritura | La fioritura è molto evidente, vicina al massimo |
| F4 | Fioritura in diminuzione | I fiori aperti diminuiscono e molti stanno appassendo |
| F5 | Fioritura terminata | La fioritura è sostanzialmente conclusa |

Non serve stimare percentuali e non c'è una sequenza obbligatoria: una prima segnalazione può essere direttamente F3 o F5.

## Architettura

| Componente | Soluzione |
|---|---|
| WebApp | PWA in React + TypeScript (Vite), mappa Leaflet con base satellitare Esri World Imagery (predefinita) e OpenStreetMap |
| Archivio | [Supabase](https://supabase.com) (PostgreSQL): accesso anonimo, permessi per partecipante (RLS), archivio foto privato, vista di esportazione |
| Meteo (fasi 2–3) | [Open-Meteo](https://open-meteo.com): ERA5-Land dal 1950 e previsioni a 16 giorni |
| Modelli fenologici (fasi 2–3) | [pyPhenology](https://github.com/sdtaylor/pyPhenology): modelli a gradi giorno con calibrazione |
| Automazioni | GitHub Actions: pubblicazione della WebApp; in seguito previsioni notturne e ricalibrazione settimanale |
| Analisi territoriali | Script Google Earth Engine *ApiPRO MAP 1.10* (NDVI, NDRE, CORINE, DTM, GDD) in `legacy/gee/` |

Dettagli in [`docs/ARCHITETTURA.md`](docs/ARCHITETTURA.md).

## Piano di sviluppo

- [x] **Fase 1 – Raccolta**: WebApp di segnalazione secondo protocollo, database, esportazione CSV *(release 0.1, in prova con l'Università di Padova)*
- [~] **Fase 2 – Previsioni** (in corso, versione sperimentale 0.5.0): modello a gradi giorno (soglie UNIPD riviste il 03/12/2026 per robinia, castagno e tiglio; colza e girasole dalla data di semina/emergenza) con dati Open-Meteo ERA5-Land e previsioni a 16 giorni, calcolo notturno, schermata Previsioni con filtro Alberi / Prati e campi e misuratore della fioritura (0.3.1) – vedi [docs/PREVISIONI.md](docs/PREVISIONI.md) e [docs/GRAFICA.md](docs/GRAFICA.md)
- [ ] **Fase 3 – Calibrazione**: ricalibrazione automatica con le segnalazioni, registro delle versioni del modello ed errore medio in giorni
- [ ] **Fase 4 – Mappe**: livelli di potenzialità mellifera da Earth Engine e indice millefiori

## Dati e riservatezza

- I partecipanti **non forniscono nome né email**: un codice anonimo riconosce le segnalazioni dello stesso dispositivo.
- Ogni partecipante vede e corregge solo le proprie segnalazioni.
- Il CSV per le elaborazioni scientifiche contiene: identificativi anonimi, specie, fase, data dell'osservazione e d'inserimento, coordinate, presenza della foto, note, avvisi di qualità e, per colza e girasole, le date di semina o di emergenza se indicate.
- Le segnalazioni **non sono in questo repository**: stanno nel database del progetto.
- L'informativa privacy completa sarà pubblicata prima del lancio.

## Struttura del repository

```
apipro-fioriture/
├── app/                  WebApp PWA (React + TypeScript)
│   └── src/              schermate, componenti, controlli, archivio dati
├── config/               catalogo specie (con fonti) e scala F0–F5
├── supabase/migrations/  schema del database, permessi, archivio foto
├── docs/                 architettura, riferimenti, immagini
├── legacy/gee/           script Earth Engine ApiPRO MAP 1.10
└── .github/workflows/    pubblicazione automatica della versione di prova
```

## Sviluppo locale

```bash
cd app
npm install
npm run dev     # senza variabili VITE_SUPABASE_* parte in MODALITÀ DEMO (dati solo nel browser)
npm test        # test dei controlli e dell'esportazione CSV
npm run build
npm run screenshots   # schermate di docs/img e controllo a 360 px (vedi docs/GRAFICA.md)
```

Per collegarsi a un database copiare `app/.env.example` in `app/.env.local` e indicare URL e chiave pubblica del progetto Supabase. Lo schema si applica con i file di `supabase/migrations/` in ordine.

## Crediti, fonti e licenza

**Gruppo Operativo ApiPRO** – Apicoltura e Innovazione per la Produzione Regionale Ottimizzata (PEI-AGRI, CSR Veneto 2023–2027, Intervento SRG01). Capofila: Moretto Farm Società Agricola s.s.
Coordinamento tecnico e sviluppo: Dott. For. Johnny Moretto, Ph.D. (ATEA Group / Moretto Farm). Partner scientifico: Università di Padova.

Fonti e software di terzi:
- Taylor S.D. (2018). *pyPhenology: A python framework for plant phenology modelling*. JOSS 3(28):827. https://doi.org/10.21105/joss.00827
- Open-Meteo, dati ERA5 / ERA5-Land (CC BY 4.0).
- Mappe © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors; immagini satellitari © Esri, Maxar, Earthstar Geographics; libreria Leaflet.
- Finestre di fioritura: fonti indicate per specie in [`config/species.yaml`](config/species.yaml).

Codice distribuito con **licenza MIT** (vedi [`LICENSE`](LICENSE)).

<p align="center"><img src="docs/img/loghi-istituzionali.jpg" width="620" alt="Cofinanziato dall'Unione europea – Repubblica Italiana – Regione del Veneto – Sviluppo Rurale Veneto 2023-2027"></p>

<p align="center"><sub><i>Intervento cofinanziato dal Fondo europeo agricolo per lo sviluppo rurale (FEASR) – CSR Veneto 2023-2027, Intervento SRG01 – DGR 1132/2025 – Gruppo Operativo ApiPRO – Apicoltura e Innovazione per la Produzione Regionale Ottimizzata – Capofila: Moretto Farm Società Agricola s.s. – CUP B69H26001250009</i></sub></p>
