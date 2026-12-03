const { chromium } = require('playwright-core')
const fs = require('fs')
const path = require('path')

const outDir = 'C:/Users/Omar Perrusquia/AppData/Local/Temp/opencode/slides10'
fs.mkdirSync(outDir, { recursive: true })

;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  await page.goto('http://localhost:3030', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  await page.evaluate(() => document.fonts.ready)
  await page.addStyleTag({ content: '.audio-dock{display:none!important}' })

  for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowLeft')
  await page.waitForTimeout(1200)

  const total = await page.evaluate(() => document.querySelectorAll('.slidev-page').length)
  console.log('slide count:', total)

  for (let i = 1; i <= total; i++) {
    const info = await page.evaluate(() => {
      const el = document.querySelector('.slidev-page-active')
      const layout = el?.querySelector('.slidev-layout')
      return {
        no: el?.getAttribute('data-slidev-no'),
        title: el?.innerText.split('\n').filter(Boolean).slice(0, 3).join(' / '),
        overflow: layout ? layout.scrollHeight > layout.clientHeight + 2 : false,
      }
    })
    console.log(i, JSON.stringify(info))
    if ([1, 5, 8, 9].includes(i)) {
      await page.screenshot({ path: path.join(outDir, `slide-${i}.png`) })
    }
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(1600)
  }

  console.log('errors:', errors.slice(0, 6))
  await browser.close()
})()
