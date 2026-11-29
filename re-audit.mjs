import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const chromium = require('@sparticuz/chromium').default
const { chromium: pw } = require('playwright')
const fs = require('fs')
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')
const BASE = 'http://localhost:3001'
const browser = await pw.launch({ executablePath: '/tmp/chromium', args: chromium.args, headless: true })
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']

async function audit(name, path, width = 1280, shot) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE + path, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(1000)
  await page.evaluate(axeSrc)
  const r = await page.evaluate(async (tags) => {
    const res = await window.axe.run(document, { runOnly: { type: 'tag', values: tags } })
    return res.violations.map(v => ({ id: v.id, n: v.nodes.length, targets: v.nodes.map(x => x.target[0]?.slice(0, 70)) }))
  }, TAGS)
  console.log(name, JSON.stringify(r))
  if (shot) await page.screenshot({ path: `shots/${shot}.png` })
  await ctx.close()
}
await audit('home', '/', 1280, 'home-fixed')
await audit('teens', '/teens', 1280, 'teens-fixed')
await audit('cells', '/cells', 1280)
await audit('youth-1280', '/youth', 1280, 'youth-fixed')
await audit('main-1024', '/', 1024)
await audit('youth-1024', '/youth', 1024)
await browser.close()
console.log('done')
