# Novità della versione 0.5.0 (04/12/2026)

Documento descrittivo della versione sperimentale 0.5.0 della WebApp ApiPRO Fioriture
(https://johnnym1986.github.io/apipro-fioriture/). Origine: mail di M. Birolo (UNIPD, DAFNAE) del 03/12/2026
(revisione delle soglie, file `APIPRO_WP3_Att8_Parametri_modello_fioriture_UNIPD_R01_2026-12-03.xlsx`) e del 04/12/2026
(foto reali delle piante e pagina con il protocollo).

## Cosa è cambiato

| Tema | Prima (0.4.2) | Ora (0.5.0) |
|---|---|---|
| Soglie GDD robinia | 350 / 450 / 550 | 250 / 350 / 450 |
| Soglie GDD castagno | 950 / 1100 / 1250 | 750 / 900 / 1050 |
| Soglie GDD tiglio | 800 / 950 / 1100 | 650 / 800 / 950 |
| T base e inizio accumulo | 5 °C, 1° marzo | invariati |
| Colza e girasole | solo calendario | gradi giorno se si indica la data di semina (colza) o di semina / emergenza (girasole); altrimenti calendario |
| Pagina «Riconoscere le piante» | – | 2 foto reali per specie + protocollo; pulsante «?» nella segnalazione; link diretto `#piante` |
| Forza degli alveari | 0 = vuoto, 6 = pieno | 0 = sesto completamente privo di api; 1–6 classi uniformi da 1/6 di superficie |
| Correzione per la quota | nessuna (solo temperature) | verificato: nessuna; confermati avvisi 15 km / 150 m |
| Scala F0–F5 | – | invariata |

## Date medie prima e dopo

Mediane nei 17 punti di pianura e collina, anni 2006–2025, meteo reale ERA5-Land.

| Specie | Fase | 0.4.1 | 0.5.0 | Differenza |
|---|---|---|---|---|
| Robinia | F1 inizio | 05/05 | 23/04 | −12 giorni |
| Robinia | F3 piena | 14/05 | 05/05 | −9 giorni |
| Robinia | F5 fine | 23/05 | 14/05 | −9 giorni |
| Castagno | F1 inizio | 20/06 | 07/06 | **−13 giorni** (1 giorno oltre la stima UNIPD di 9–12) |
| Castagno | F3 piena | 29/06 | 17/06 | −12 giorni |
| Castagno | F5 fine | 07/07 | 26/06 | −11 giorni |
| Tiglio | F1 inizio | 10/06 | 31/05 | −10 giorni |
| Tiglio | F3 piena | 20/06 | 10/06 | −10 giorni |
| Tiglio | F5 fine | 29/06 | 20/06 | −9 giorni |

Dettagli del modello e del calcolo da semina/emergenza in [PREVISIONI.md](PREVISIONI.md).

## Colza e girasole: dove si inserisce la data

- **Segnalazione**, passo «Data»: per la colza «Data di semina (facoltativa)»; per il girasole «Data di semina /
  emergenza (facoltativa)» con la scelta Semina / Emergenza. Controlli: non futura, non dopo l'osservazione, al massimo
  15 mesi prima.
- **Previsioni**: nella scheda di colza e girasole il pulsante «Calcola la stima» permette di indicare la data anche
  senza fare una segnalazione. La data resta salvata sul dispositivo.
- **Database** (migrazione `supabase/migrations/0006_semina_emergenza.sql`, applicata il 04/12/2026 sul progetto TEST):
  colonne `sowing_date` ed `emergence_date` della tabella `observations`; nell'esportazione CSV `data_semina` e
  `data_emergenza` (in fondo alle colonne).

## Riconoscere le piante e protocollo

- Pagina raggiungibile da **Inizio**, da **Info** e con il link diretto
  https://johnnym1986.github.io/apipro-fioriture/#piante (o `#piante-robinia`, `#piante-tiglio`…).
- Nel passo «Pianta» della segnalazione ogni specie ha il pulsante **?**: si apre la scheda con le due foto e si può
  scegliere la pianta da lì.
- Protocollo: riassunto fedele del documento UNIPD «ApiPRO_WP3_ProtocolloMonitoraggioFenologico» (obiettivo, che cosa
  osservare, fasi F0–F5, come inviare, quando e quanto spesso, due modi per partecipare).
- Descrizioni per riconoscere le piante e periodi di fioritura: prima versione ApiPRO [DA VERIFICARE con UNIPD].
- Foto: 800 × 600 px, circa 75–125 KB l'una, caricate solo quando si apre la pagina.

### Fonti delle foto (Wikimedia Commons, licenze libere)

Autore e licenza sono riportati anche sotto ogni foto nell'app. Nessuna foto senza licenza libera; nessun segnaposto.

| Pianta | Foto | File su Commons | Autore | Licenza |
|---|---|---|---|---|
| Acacia (robinia) | senza fiori | [File:20180609Robinia pseudoacacia2.jpg](https://commons.wikimedia.org/wiki/File:20180609Robinia_pseudoacacia2.jpg) | AnRo0002 | CC0 |
| Acacia (robinia) | in fioritura | [File:20130528Robinia pseudoacacia Hockenheim3.jpg](https://commons.wikimedia.org/wiki/File:20130528Robinia_pseudoacacia_Hockenheim3.jpg) | AnRo0002 | CC0 |
| Castagno | senza fiori | [File:20190803Castanea sativa.jpg](https://commons.wikimedia.org/wiki/File:20190803Castanea_sativa.jpg) | AnRo0002 | CC0 |
| Castagno | in fioritura | [File:20250615Castanea sativa2.jpg](https://commons.wikimedia.org/wiki/File:20250615Castanea_sativa2.jpg) | AnRo0002 | CC0 |
| Tiglio | senza fiori | [File:20130716Tilia cordata1.jpg](https://commons.wikimedia.org/wiki/File:20130716Tilia_cordata1.jpg) | AnRo0002 | CC0 |
| Tiglio | in fioritura | [File:20180608Tilia cordata1.jpg](https://commons.wikimedia.org/wiki/File:20180608Tilia_cordata1.jpg) | AnRo0002 | CC0 |
| Colza | senza fiori | [File:Colza fourrager feuillage.jpg](https://commons.wikimedia.org/wiki/File:Colza_fourrager_feuillage.jpg) | Arn | CC BY-SA 4.0 |
| Colza | in fioritura | [File:Rapeseed oil plant flowering.jpg](https://commons.wikimedia.org/wiki/File:Rapeseed_oil_plant_flowering.jpg) | Aneth David (SLU) | CC BY-SA 4.0 |
| Girasole | senza fiori | [File:Helianthus annuus leaf2 - Flickr - Macleay Grass Man.jpg](https://commons.wikimedia.org/wiki/File:Helianthus_annuus_leaf2_-_Flickr_-_Macleay_Grass_Man.jpg) | Harry Rose from Dungog, Australia | CC BY 2.0 |
| Girasole | in fioritura | [File:Fioritura di girasoli in Valdarno Superiore - Reggello Firenze.jpg](https://commons.wikimedia.org/wiki/File:Fioritura_di_girasoli_in_Valdarno_Superiore_-_Reggello_Firenze.jpg) | PROPOLI87 | CC BY-SA 4.0 |
| Tarassaco | senza fiori | [File:Taraxacum officinale plant7 (15754259134).jpg](https://commons.wikimedia.org/wiki/File:Taraxacum_officinale_plant7_(15754259134).jpg) | Harry Rose from South West Rocks, Australia | CC BY 2.0 |
| Tarassaco | in fioritura | [File:Taraxacum officinale (dandelion), dandelion with yellow flowers and a ripe seed head in grass (SaatPilot).jpg](https://commons.wikimedia.org/wiki/File:Taraxacum_officinale_(dandelion),_dandelion_with_yellow_flowers_and_a_ripe_seed_head_in_grass_(SaatPilot).jpg) | Steffen Bauer (www.saatpilot.de) | CC BY 4.0 |
| Amorfa | senza fiori | [File:(ms) Amorpha fruticosa 2.jpg](https://commons.wikimedia.org/wiki/File:(ms)_Amorpha_fruticosa_2.jpg) | Hladac | CC BY-SA 4.0 |
| Amorfa | in fioritura | [File:20170717Amorpha fruticosa1.jpg](https://commons.wikimedia.org/wiki/File:20170717Amorpha_fruticosa1.jpg) | AnRo0002 | CC0 |
| Edera | senza fiori | [File:Gibberd Garden tree truck ivy Harlow Essex England.jpg](https://commons.wikimedia.org/wiki/File:Gibberd_Garden_tree_truck_ivy_Harlow_Essex_England.jpg) | Acabashi | CC BY-SA 4.0 |
| Edera | in fioritura | [File:20121015Hedera helix3.jpg](https://commons.wikimedia.org/wiki/File:20121015Hedera_helix3.jpg) | AnRo0002 | CC0 |
| Rododendro | senza fiori | [File:2017-07-15 (047) Rhododendron ferrugineum (rusty-leaved alpenrose) at Matrei in Osttirol, Austria.jpg](https://commons.wikimedia.org/wiki/File:2017-07-15_(047)_Rhododendron_ferrugineum_(rusty-leaved_alpenrose)_at_Matrei_in_Osttirol,_Austria.jpg) | GT1976 | CC BY-SA 4.0 |
| Rododendro | in fioritura | [File:Alpenrose-rhododendron.jpg](https://commons.wikimedia.org/wiki/File:Alpenrose-rhododendron.jpg) | Holger Krisp | CC BY 3.0 |
| Limonio | senza fiori | [File:Limonium narbonense sl34.jpg](https://commons.wikimedia.org/wiki/File:Limonium_narbonense_sl34.jpg) | Stefan.lefnaer | CC BY-SA 4.0 |
| Limonio | in fioritura | [File:Limonium narbonense sl41.jpg](https://commons.wikimedia.org/wiki/File:Limonium_narbonense_sl41.jpg) | Stefan.lefnaer | CC BY-SA 4.0 |
| Astro marino | senza fiori | [File:Aster tripolium 1 by Line1.JPG](https://commons.wikimedia.org/wiki/File:Aster_tripolium_1_by_Line1.JPG) | Liné1 | CC BY-SA 3.0 |
| Astro marino | in fioritura | [File:Aster tripolium RH (11).jpg](https://commons.wikimedia.org/wiki/File:Aster_tripolium_RH_(11).jpg) | Rob Hille | CC BY-SA 3.0 |

Note sulle foto: colza «senza fiori» mostra foglie di colza da foraggio (sempre *Brassica napus*), non un campo in rosetta
autunnale; girasole «senza fiori» e tarassaco «senza fiori» sono foto scattate in Australia (non c'erano foto europee con
licenza libera adatte); le altre sono europee (girasole in fioritura: Valdarno, Toscana). Da sostituire volentieri con foto
ApiPRO / Moretto Farm quando disponibili.

## Forza degli alveari: scala dei valori

0 = sesto completamente privo di api; 1 = api fino a 1/6 della superficie del sesto; 2 = fino a 2/6; 3 = fino a metà;
4 = fino a 4/6; 5 = fino a 5/6; 6 = tutto il sesto coperto. Aggiornati: aiuto sotto la griglia (toccando un valore se ne
legge il significato), istruzioni, report PDF ed esportazione CSV (colonna `scala_valori`).

## Verifiche fatte (04/12/2026)

- Modello: 9 test (anche la nuova serie da semina); app: 29 test; compilazione ok.
- Browser, modalità DEMO, a 360 px (telefono), 1366 px e 1920 px (PC): 57 controlli su pagina piante, pulsante «?»,
  data di semina e di emergenza, previsioni, CSV, link diretto, nessuno scorrimento orizzontale; più i 22 controlli della
  release 0.4 (altre segnalazioni, codici, forza, PDF).
- Database TEST: colonne e vincoli verificati dopo la migrazione.

## Cosa resta da fare

- Far controllare a UNIPD le descrizioni delle piante e la scelta per il girasole con la sola data di semina.
- Sostituire nel tempo le foto con foto proprie del progetto, se disponibili.
- Verificare le nuove soglie con le prime segnalazioni reali (fase 3).
