const { chromium } = require('playwright-core')
const path = require('path')

;(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
  })
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
  await page.goto('http://localhost:3030', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2600)
  await page.evaluate(() => document.fonts.ready)

  for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowLeft')
  await page.waitForTimeout(1400)

  for (let i = 1; i <= 13; i++) {
    const no = await page.evaluate(() => {
      const el = document.querySelector('.slidev-page-active')
      return el ? el.getAttribute('data-slidev-no') : null
    })
    await page.screenshot({ path: path.join('assets', `shot-${String(i).padStart(2, '0')}.png`) })
    console.log('slide', i, 'active', no)
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(1700)
  }

  // Inspect the transition classes applied during a change
  await page.keyboard.press('ArrowLeft')
  await page.waitForTimeout(60)
  const transitionInfo = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll('[class*="fade"]')]
      .map(n => n.className)
      .filter(c => typeof c === 'string' && c.includes('fade'))
    return { nodes, duration: getComputedStyle(document.documentElement).getPropertyValue('--slidev-transition-duration') }
  })
  console.log('transition:', JSON.stringify(transitionInfo))

  await browser.close()
})()
