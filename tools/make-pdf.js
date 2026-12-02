const { chromium } = require('playwright-core')
;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
  await page.goto('http://localhost:3030/export/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  await page.evaluate(() => document.fonts.ready)
  await page.addStyleTag({ content: '.audio-dock{display:none!important}' })
  await page.pdf({
    path: 'Fundamentos-del-control.pdf',
    printBackground: true,
    preferCSSPageSize: true,
  })
  await browser.close()
  console.log('pdf done')
})()
