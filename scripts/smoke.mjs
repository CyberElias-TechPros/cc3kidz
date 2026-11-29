// Production smoke test — 5 critical journeys against a running server.
// Usage: node scripts/smoke.mjs [baseUrl] (default http://127.0.0.1:3000)
import { chromium } from 'playwright'
const base = process.argv[2] || 'http://127.0.0.1:3000'
const browser = await chromium.launch({
  args: ['--no-sandbox', ...(process.env.CHROMIUM_PATH ? [] : [])],
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}),
})
const page = await browser.newPage()
let failed = 0
const check = async (name, fn) => {
  try { await fn(); console.log('✓', name) }
  catch (e) { failed++; console.log('✗', name, '—', String(e).slice(0, 120)) }
}

await check('home renders with hero title', async () => {
  await page.goto(base + '/', { waitUntil: 'load', timeout: 30000 })
  if (!(await page.locator('h1').first().textContent())) throw new Error('no h1')
})
await check('quiz arena serves a round', async () => {
  await page.goto(base + '/kids/quiz', { waitUntil: 'load' })
  await page.waitForSelector('.quiz-option', { timeout: 8000 })
})
await check('member login → /member dashboard', async () => {
  await page.goto(base + '/login', { waitUntil: 'load' })
  await page.fill('input[placeholder="Email"]', 'member@cc3.local')
  await page.fill('input[placeholder="Password"]', 'member123')
  await page.click('button:has-text("Sign In")')
  await page.waitForURL('**/member', { timeout: 10000 })
})
await check('admin login → /admin dashboard', async () => {
  await page.goto(base + '/login', { waitUntil: 'load' })
  await page.fill('input[placeholder="Email"]', 'admin@cc3.local')
  await page.fill('input[placeholder="Password"]', 'admin123')
  await page.click('button:has-text("Sign In")')
  await page.waitForURL('**/admin', { timeout: 10000 })
})
await check('anonymous give page loads, selects named', async () => {
  await page.goto(base + '/give', { waitUntil: 'load' })
  await page.waitForSelector('select[aria-label]', { timeout: 8000 })
})

await browser.close()
process.exit(failed ? 1 : 0)
