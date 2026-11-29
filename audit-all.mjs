import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const chromium = require('@sparticuz/chromium').default
const { chromium: pw } = require('playwright')
const fs = require('fs')
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')
const BASE = 'http://localhost:3001'
const browser = await pw.launch({ executablePath: '/tmp/chromium', args: chromium.args, headless: true })

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']

async function auditPage(name, path, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: opts.width || 1280, height: 900 } })
  const page = await ctx.newPage()
  if (opts.login) await page.request.post(BASE + '/api/auth/login', { data: { email: opts.login[0], password: opts.login[1] } })
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(opts.wait || 1200)
  if (opts.openDrawer) {
    await page.locator('button[aria-label="Toggle menu"]').click()
    await page.waitForTimeout(400)
  }
  await page.evaluate(axeSrc)
  const r = await page.evaluate(async (tags) => {
    const res = await window.axe.run(document, { runOnly: { type: 'tag', values: tags } })
    return {
      violations: res.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target.join(' '), html: n.html.slice(0, 160) })) })),
    }
  }, TAGS)
  console.log(`\n== ${name} (${path} @${opts.width || 1280}${opts.openDrawer ? ' drawer' : ''}) ==`)
  if (!r.violations.length) console.log('  CLEAN')
  for (const v of r.violations) {
    console.log(`  ${v.id} x${v.nodes.length}`)
    for (const n of v.nodes.slice(0, 6)) console.log(`    ${n.target.slice(0, 120)} | ${n.html.slice(0, 100)}`)
  }
  if (opts.shot) await page.screenshot({ path: `shots/${opts.shot}.png`, fullPage: !!opts.full })
  await ctx.close()
}

fs.mkdirSync('shots', { recursive: true })

// tap-target recheck on the 4 pages with the 9 accepted findings
await auditPage('home', '/', { shot: 'home-1280' })
await auditPage('teens', '/teens', { shot: 'teens-1280' })
await auditPage('cells', '/cells', { shot: 'cells-1280' })
await auditPage('group', '/group', { shot: 'group-1280' })

// nav: youth @1280 (was 39% visible), @1024, and drawers
await auditPage('youth-1280', '/youth', { width: 1280, shot: 'youth-1280' })
await auditPage('youth-1024', '/youth', { width: 1024, shot: 'youth-1024' })
await auditPage('main-1280', '/', { width: 1280 })
await auditPage('teens-1024-drawer', '/teens', { width: 1024, openDrawer: true, shot: 'teens-drawer' })

// new pages: salvation + verify (axe)
await auditPage('salvation', '/salvation', { shot: 'salvation', full: true })
await auditPage('verify', '/foundation-school/verify')

// admin cohorts
await auditPage('admin-foundation', '/admin/foundation', { login: ['admin@cc3.local', 'admin123'], wait: 1800, shot: 'admin-cohorts', full: true })

await browser.close()
console.log('\nAUDIT DONE')
