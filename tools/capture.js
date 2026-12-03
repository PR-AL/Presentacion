const { chromium } = require('playwright-core')
const fs = require('fs')
const path = require('path')

const outDir = path.join('preview')
fs.mkdirSync(outDir, { recursive: true })

;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
  await page.goto('http://localhost:3030', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2600)
  await page.evaluate(() => document.fonts.ready)
  await page.addStyleTag({ content: '.audio-dock{display:none!important}' })

  for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowLeft')
  await page.waitForTimeout(1300)

  const total = await page.evaluate(() => document.querySelectorAll('.slidev-page').length)
  for (let i = 1; i <= total; i++) {
    await page.screenshot({ path: path.join(outDir, `shot-${String(i).padStart(2, '0')}.png`) })
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(1600)
  }
  await browser.close()
  console.log('captured', total, 'slides')
})()
