# Bozza di risposta a Marco Birolo – versione 0.5.0

> Testo pronto da copiare nella risposta al thread «Re: ApiPRO WebApp – versione aggiornata e parametri del modello da
> controllare». **Da inviare a cura di Johnny** (nessuna mail è stata spedita automaticamente).
> A: marco.birolo@unipd.it – Cc: lorenzo.marini@unipd.it
>
> La modifica del database per le date di semina/emergenza è già stata applicata (04/12/2026).

---

**Oggetto:** Re: ApiPRO WebApp – versione 0.5.0 con le nuove soglie e la pagina per riconoscere le piante

Ciao Marco,

grazie per le soglie riviste e per i suggerimenti. Ho preparato la nuova versione sperimentale **0.5.0** della WebApp,
già online qui (anche da telefono):

https://johnnym1986.github.io/apipro-fioriture/

**1. Nuove soglie GDD (T base 5 °C, accumulo dal 1° marzo)**

Ho inserito i valori del tuo file R01: robinia 250 / 350 / 450, castagno 750 / 900 / 1050, tiglio 650 / 800 / 950.
Le altre specie sono invariate. Queste sono le date mediane che ne risultano nei punti di pianura e collina del Veneto
(17 punti, anni 2006–2025, meteo ERA5-Land), a confronto con la versione precedente:

| Specie | Fase | Versione 0.4.1 | Versione 0.5.0 | Differenza |
|---|---|---|---|---|
| Robinia | Inizio (F1) | 5 maggio | 23 aprile | −12 giorni |
| Robinia | Piena (F3) | 14 maggio | 5 maggio | −9 giorni |
| Robinia | Fine (F5) | 23 maggio | 14 maggio | −9 giorni |
| Castagno | Inizio (F1) | 20 giugno | 7 giugno | −13 giorni |
| Castagno | Piena (F3) | 29 giugno | 17 giugno | −12 giorni |
| Castagno | Fine (F5) | 7 luglio | 26 giugno | −11 giorni |
| Tiglio | Inizio (F1) | 10 giugno | 31 maggio | −10 giorni |
| Tiglio | Piena (F3) | 20 giugno | 10 giugno | −10 giorni |
| Tiglio | Fine (F5) | 29 giugno | 20 giugno | −9 giorni |

L'anticipo è in linea con quanto ti aspettavi (9–12 giorni); solo l'inizio fioritura del castagno anticipa di 13 giorni,
un giorno in più.

**2. Colza e girasole**

Nella segnalazione c'è ora un campo facoltativo: «Data di semina» per la colza e «Data di semina / emergenza» per il
girasole, con la scelta tra le due, che restano informazioni distinte (due colonne separate anche nell'esportazione CSV).
Se la data viene indicata, la previsione non è più «solo calendario» ma usa le tue soglie (colza 1050 / 1188 / 1350 GDD
con T base 4 °C dalla semina; girasole 720 / 817 / 930 GDD con T base 6 °C dall'emergenza). Senza la data resta il
calendario. Se per il girasole si conosce solo la semina, per ora sommo i gradi giorno dalla semina: la data risulta un
po' anticipata. Ti sembra accettabile o preferisci stimare l'emergenza (per esempio con un numero di giorni o di gradi
giorno dalla semina)?

**3. Riconoscere le piante e protocollo**

Come suggerivi, c'è una pagina a parte, «Riconoscere le piante», con due foto reali per ognuna delle 11 piante (senza
fiori e in fioritura) e il protocollo di osservazione completo, con le fasi F0–F5:

https://johnnym1986.github.io/apipro-fioriture/#piante

Si apre anche da Inizio e da Info, e nella segnalazione, al passo «Pianta», ogni specie ha un pulsante «?» che mostra le
sue foto. Le foto vengono da Wikimedia Commons con licenza libera (autore e licenza sono indicati sotto ogni foto).
Per colza, girasole e tarassaco «senza fiori» non ho trovato foto europee adatte e con licenza libera: se nel progetto ci sono foto nostre le sostituisco volentieri. Le brevi descrizioni per riconoscere ogni pianta le ho scritte io: ti chiederei di dare un'occhiata e
correggerle dove serve.

**4. Altre conferme**

- Scala F0–F5 invariata.
- Avviso di precisione confermato a 15 km e 150 m di dislivello. Ho verificato che il modello non applica correzioni
  per la quota oltre alle temperature ERA5-Land di ogni punto, che tengono già conto della quota: non ho aggiunto altro.
- Forza degli alveari: lo 0 vale solo per il sesto completamente privo di api; le classi da 1 a 6 hanno tutte la stessa
  ampiezza (1 = api fino a 1/6 della superficie del sesto, 2 = fino a 2/6 … 6 = tutto coperto). La definizione è
  nell'aiuto, nel report PDF e nell'esportazione.

Come dicevi, le soglie restano da verificare con le osservazioni reali: appena arrivano le prime segnalazioni potremo
confrontarle con le previsioni e ritararle.

Grazie mille e a presto,
Johnny
