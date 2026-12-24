import { chromium } from 'playwright-core'
import fs from 'node:fs'

const base = 'http://127.0.0.1:4173/azilal-demo/'
const out = '/workspace/azilal-site/_shots'
fs.mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] })

async function shot(name, { width, height, lang, mobile = false, full = false, action = null }) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile })
  const page = await ctx.newPage()
  await page.addInitScript((l) => { try { localStorage.setItem('azilal.langue', l) } catch (e) {} }, lang)
  await page.goto(base, { waitUntil: 'load' })
  await page.waitForTimeout(1500)
  if (action) { await action(page); await page.waitForTimeout(700) }
  const metrics = await page.evaluate(() => {
    const d = document.documentElement
    const clipped = []
    document.querySelectorAll('h1,h2,h3,p,li,dd,dt,button,a').forEach((el) => {
      if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0) clipped.push((el.textContent || '').trim().slice(0, 40))
    })
    return { lang: d.lang, dir: d.dir, sw: d.scrollWidth, cw: d.clientWidth, overflowX: d.scrollWidth > d.clientWidth, bodyFont: getComputedStyle(document.body).fontFamily, h1Font: getComputedStyle(document.querySelector('h1')).fontFamily, clipped: clipped.slice(0, 5) }
  })
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: full })
  console.log(name, JSON.stringify(metrics))
  await ctx.close()
}

await shot('desktop-fr-hero', { width: 1440, height: 900, lang: 'fr' })
await shot('desktop-ar-hero', { width: 1440, height: 900, lang: 'ar' })
await shot('desktop-fr-full', { width: 1440, height: 900, lang: 'fr', full: true })
await shot('desktop-ar-full', { width: 1440, height: 900, lang: 'ar', full: true })
await shot('mobile-fr', { width: 390, height: 844, lang: 'fr', mobile: true, full: true })
await shot('mobile-ar', { width: 390, height: 844, lang: 'ar', mobile: true, full: true })
await shot('modal-fr', { width: 1440, height: 900, lang: 'fr', action: async (p) => { await p.locator('#sites button').first().click() } })
await shot('modal-ar', { width: 1440, height: 900, lang: 'ar', action: async (p) => { await p.locator('#guides button').first().click() } })
await browser.close()
