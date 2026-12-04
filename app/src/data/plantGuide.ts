// Pagina «Riconoscere le piante e protocollo» (release 0.5.0, richiesta di M. Birolo, mail 04/12/2026).
// Descrizioni per il riconoscimento: testo ApiPRO [DA VERIFICARE con UNIPD]. Periodi di fioritura: finestre di
// letteratura di config/species.yaml (indicativi per il Veneto). Foto: src/data/plantPhotos.json (licenze libere).
import photos from './plantPhotos.json'

export interface PlantPhoto {
  file: string
  author: string
  license: string
  license_url?: string
  source: string
  title?: string
  alt: string
}

export const PLANT_PHOTOS = photos as Record<string, { pianta: PlantPhoto | null; fiore: PlantPhoto | null } | undefined>

export interface PlantText {
  /** come riconoscerla senza fiori */
  leaves: string
  /** come riconoscerla in fioritura */
  flowers: string
  /** periodo di fioritura indicativo */
  period: string
}

export const PLANT_TEXT: Record<string, PlantText> = {
  robinia: {
    leaves: 'Albero con foglie composte da 7–21 foglioline ovali, disposte a coppie lungo un asse; sui rami giovani due spine appaiate alla base delle foglie.',
    flowers: 'Grappoli pendenti di fiori bianchi a farfalla, molto profumati.',
    period: 'aprile–maggio'
  },
  castagno: {
    leaves: 'Foglie lunghe e strette (15–25 cm), lucide, con il margine a denti appuntiti; in autunno i ricci spinosi con le castagne.',
    flowers: 'Lunghi amenti sottili color giallo crema, a ciuffi in cima ai rami, con odore intenso.',
    period: 'giugno'
  },
  tiglio: {
    leaves: 'Foglie a forma di cuore, con la base un po\' asimmetrica e il margine finemente dentato.',
    flowers: 'Piccoli fiori giallo chiaro, profumati, in gruppi pendenti attaccati a una brattea allungata simile a una linguetta.',
    period: 'maggio–luglio'
  },
  colza: {
    leaves: 'Pianta coltivata in campo; foglie grigio-verdi e un po\' cerose, quelle basse lobate. In inverno forma rosette basse e fitte.',
    flowers: 'Fiori gialli a quattro petali disposti a croce, in grappoli: il campo diventa giallo intenso.',
    period: 'aprile–maggio'
  },
  girasole: {
    leaves: 'Fusto alto e robusto, foglie grandi a forma di cuore, ruvide al tatto.',
    flowers: 'Un grande capolino con petali gialli intorno e un disco centrale bruno.',
    period: 'giugno–agosto'
  },
  tarassaco: {
    leaves: 'Rosetta di foglie a terra, profondamente dentate («dente di leone»), senza fusto.',
    flowers: 'Fiori gialli singoli su steli cavi senza foglie; dopo la fioritura i «soffioni» bianchi.',
    period: 'marzo–maggio (anche oltre, a ondate)'
  },
  amorfa: {
    leaves: 'Arbusto di 1–4 m lungo fiumi, argini e zone umide; foglie composte da molte foglioline ovali.',
    flowers: 'Spighe erette di piccoli fiori viola scuro con le antere arancioni ben visibili.',
    period: 'maggio–giugno, subito dopo l\'acacia'
  },
  edera: {
    leaves: 'Rampicante sempreverde su tronchi, siepi e muri; foglie lucide con 3–5 lobi, intere e a rombo sui rami che fioriscono.',
    flowers: 'Ombrelle sferiche di piccoli fiori giallo-verdi, molto visitate dagli insetti in autunno.',
    period: 'settembre–ottobre'
  },
  rododendro: {
    leaves: 'Arbusto basso di montagna, sempreverde; foglie coriacee ellittiche, nel rododendro ferrugineo color ruggine sotto.',
    flowers: 'Fiori rosa-rossi a imbuto, a gruppi in cima ai rami; macchie colorate sui pendii.',
    period: 'giugno–luglio'
  },
  limonio: {
    leaves: 'Pianta delle barene; foglie spesse a rosetta vicino al suolo, da cui partono fusti ramificati.',
    flowers: 'Tanti piccoli fiori lilla-viola sui fusti ramificati: in estate le barene si colorano di viola.',
    period: 'giugno–settembre'
  },
  astro_marino: {
    leaves: 'Pianta delle barene e dei suoli salmastri, con foglie carnose, strette e allungate.',
    flowers: 'Fiori a margherita con petali lilla-viola e centro giallo.',
    period: 'luglio–settembre'
  }
}
