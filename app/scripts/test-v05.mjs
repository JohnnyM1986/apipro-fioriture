// Prova nel browser delle funzioni della release 0.5.0 (modalità DEMO, dati solo nel browser della prova):
// pagina «Riconoscere le piante», pulsante «?» nella segnalazione, data di semina (colza) e di emergenza (girasole)
// con la stima nelle Previsioni, colonne del CSV. Serve app/public/data con predictions.json e gdd_semina.json
// della stagione 2027 (python model/run.py forecast).
// Uso (dalla cartella app): node scripts/test-v05.mjs <cartella schermate>
import { createServer } from 'vite'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import { readFileSync } from 'node:fs'

const dir0 = process.argv[2]
if (!dir0) { console.error('Uso: node scripts/test-v05.mjs <cartella>'); process.exit(2) }
const dir = dir0.replace(/[\\/]?$/, '/')
const appDir = fileURLToPath(new URL('..', import.meta.url))
const DAY = new Date('2027-05-12T09:30:00+02:00')

const server = await createServer({ root: appDir, logLevel: 'error', server: { port: 5199, strictPort: true } })
await server.listen()
const browser = await chromium.launch()
const log = []
const check = (ok, msg) => { log.push(`${ok ? 'OK ' : 'ERRORE'} ${msg}`); if (!ok) process.exitCode = 1 }

async function run(width, height, tag) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, locale: 'it-IT', timezoneId: 'Europe/Rome', acceptDownloads: true })
  await ctx.addInitScript(() => {
    if (localStorage.getItem('apipro.seeded')) return
    localStorage.setItem('apipro.seeded', '1')
    localStorage.setItem('apipro.forecastPoint', 'treviso')
    localStorage.setItem('apipro.sites', JSON.stringify([{ id: 's1', name: 'Campo di Treviso', lat: 45.667, lon: 12.243, created_at: '2027-03-02T10:00:00Z' }]))
  })
  const p = await ctx.newPage()
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('dialog', (d) => d.accept())
  await p.clock.setFixedTime(DAY)
  const over = () => p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  const shot = async (n, full = true) => { await p.waitForTimeout(350); await p.screenshot({ path: `${dir}${tag}_${n}.png`, fullPage: full }) }

  // 1. pagina delle piante da Inizio
  await p.goto('http://localhost:5199/')
  await p.waitForSelector('.hero')
  await p.locator('.strength-card', { hasText: 'Riconoscere le piante' }).click()
  await p.waitForSelector('.pg-card')
  check((await p.locator('.pg-card').count()) === 11, `${tag} pagina piante: 11 schede`)
  await p.evaluate(async () => { for (const i of document.querySelectorAll('.pg-photo img')) { i.loading = 'eager'; if (!i.complete) await new Promise((r) => { i.onload = r; i.onerror = r }) } })
  const imgs = await p.evaluate(() => [...document.querySelectorAll('.pg-photo img')].map((i) => ({ ok: i.naturalWidth > 0, src: i.getAttribute('src') })))
  const ph = await p.locator('.pg-ph').count()
  check(imgs.every((i) => i.ok), `${tag} foto caricate: ${imgs.length} (segnaposto: ${ph}) ${imgs.filter((i) => !i.ok).map((i) => i.src).join(' ')}`)
  check(imgs.length + ph === 22, `${tag} 2 riquadri per specie`)
  check((await p.locator('.pg-credit').count()) === imgs.length, `${tag} autore e licenza sotto ogni foto`)
  check((await over()) === 0, `${tag} pagina piante senza scorrimento orizzontale`)
  check(p.url().endsWith('#piante'), `${tag} indirizzo diretto #piante`)
  await shot('1_piante', false)
  await p.locator('#protocollo').scrollIntoViewIfNeeded()
  await shot('2_protocollo', false)

  // 2. segnalazione di colza con «?» e data di semina
  await p.locator('.bottom .fab:visible, .top-new:visible').first().click()
  await p.locator('.report-card', { hasText: 'fioritura' }).first().click()
  await p.locator('.choice', { hasText: 'Campo di Treviso' }).click()
  await p.getByRole('button', { name: 'Avanti' }).click()
  await p.getByRole('button', { name: 'Come riconoscere: Colza' }).click()
  await p.waitForSelector('.sheet .pg-card')
  await shot('3_come_riconoscerla', false)
  check((await over()) === 0, `${tag} scheda «come riconoscerla» senza scorrimento orizzontale`)
  await p.getByRole('button', { name: 'Scelgo questa pianta' }).click()
  await p.locator('.phase-card', { hasText: 'Piena fioritura' }).click()
  check(await p.getByLabel(/Data di semina/).isVisible(), `${tag} colza: campo data di semina`)
  await p.getByLabel(/Data di semina/).fill('2027-06-01')
  check(await p.locator('.error', { hasText: 'futura' }).isVisible(), `${tag} data di semina futura rifiutata`)
  await p.getByLabel(/Data di semina/).fill('2026-09-15')
  await shot('4_semina_colza')
  check((await over()) === 0, `${tag} passo data senza scorrimento orizzontale`)
  await p.getByRole('button', { name: 'Avanti' }).click()
  await p.getByRole('button', { name: 'Avanti' }).click()
  { const sm = (await p.locator('.summary').innerText()).replace(/\s+/g, ' '); check(/Semina 15\/0?9\/2026/.test(sm), `${tag} riepilogo con la data di semina: ${sm}`) }
  await p.getByRole('button', { name: 'Invia segnalazione' }).click()
  await p.waitForSelector('.toast')
  const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('apipro.obs') ?? '[]').at(-1))
  check(saved?.sowing_date === '2026-09-15' && !saved?.emergence_date, `${tag} segnalazione salvata con sowing_date`)

  // 3. previsioni: colza dalla semina, girasole dall'emergenza
  const nav = p.locator('.top-nav button', { hasText: 'Previsioni' })
  if (await nav.isVisible()) await nav.click(); else await p.locator('.bottom button', { hasText: 'Previsioni' }).click()
  await p.waitForSelector('.fc-card')
  const colza = p.locator('.fc-card', { hasText: 'Colza' })
  await colza.locator('text=Stima a gradi giorno dalla semina').waitFor({ timeout: 5000 }).catch(() => {})
  check(await colza.locator('text=Stima a gradi giorno dalla semina').isVisible(), `${tag} colza: previsione dalla data di semina`)
  const girasole = p.locator('.fc-card', { hasText: 'Girasole' })
  await girasole.getByRole('button', { name: /data di semina o di emergenza/ }).click()
  await girasole.getByRole('radio', { name: 'Emergenza' }).click()
  await girasole.getByLabel(/Data di semina \/ emergenza/).fill('2027-04-20')
  await girasole.scrollIntoViewIfNeeded()
  await shot('5_girasole_form', false)
  await girasole.getByRole('button', { name: 'Calcola' }).click()
  check(await girasole.locator('text=dalla emergenza').isVisible(), `${tag} girasole: previsione dalla data di emergenza`)
  check(!(await girasole.innerText()).includes('Solo calendario'), `${tag} girasole non più «solo calendario»`)
  await colza.scrollIntoViewIfNeeded()
  await shot('6_previsioni_semina', false)
  check((await over()) === 0, `${tag} previsioni senza scorrimento orizzontale`)

  // 4. esportazione CSV con le nuove colonne (area responsabili in DEMO)
  await p.goto('http://localhost:5199/')
  await p.waitForSelector('.hero')
  await p.getByRole('button', { name: /Area responsabili/ }).click()
  await p.getByRole('tab', { name: /Esportazioni/ }).click()
  const [dl] = await Promise.all([p.waitForEvent('download'), p.locator('.export-card', { hasText: 'Fioriture' }).click()])
  const csvPath = `${dir}${tag}_fioriture.csv`
  await dl.saveAs(csvPath)
  const csv = readFileSync(csvPath, 'utf8')
  check(csv.split('\r\n')[0].endsWith('data_semina;data_emergenza') && csv.includes('2026-09-15'), `${tag} CSV con data_semina e data_emergenza`)

  // 5. collegamento diretto a una pianta
  await p.goto('http://localhost:5199/#piante-tiglio')
  await p.waitForSelector('#pianta-tiglio')
  await p.waitForTimeout(400)
  const top = await p.locator('#pianta-tiglio').evaluate((e) => e.getBoundingClientRect().top)
  check(top >= -5 && top < 200, `${tag} #piante-tiglio apre la scheda del tiglio`)

  check(errors.length === 0, `${tag} nessun errore JavaScript ${errors.join(' | ')}`)
  await ctx.close()
}

try {
  await run(360, 780, 'tel')
  await run(1366, 768, 'pc')
  await run(1920, 1080, 'pc1920')
  console.log(log.join('\n'))
} finally {
  await browser.close()
  await server.close()
}
