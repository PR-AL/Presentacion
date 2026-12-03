const { chromium } = require('playwright-core')
;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
  const errors = []
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', e => errors.push(e.message))
  const response = await page.goto('https://pr-al.github.io/Presentacion/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)
  console.log('status:', response.status())
  console.log('title:', await page.title())
  console.log('slide count:', await page.evaluate(() => document.querySelectorAll('.slidev-page').length))
  console.log('active slide:', await page.evaluate(() => document.querySelector('.slidev-page-active')?.getAttribute('data-slidev-no')))
  console.log('slide 8 questions:', await page.evaluate(() => {
    const s = document.querySelector('.slidev-page-8')
    return s ? s.innerText.includes('¿Qué opinas: el control limita') && s.innerText.includes('¿Cuál principio consideras más importante') : false
  }))
  console.log('text:', (await page.locator('.slidev-page-active').innerText()).slice(0, 220).replace(/\n/g, ' | '))
  console.log('images:', await page.evaluate(() => [...document.images].map(i => ({ src: i.currentSrc.split('/').slice(-1)[0], ok: i.complete && i.naturalWidth > 0 })).slice(0, 10)))
  console.log('audio:', await page.evaluate(() => { const a = document.querySelector('audio source'); return a ? { src: a.src, ok: !!a.src } : null }))
  console.log('errors:', errors.slice(0, 8))
  await page.screenshot({ path: 'Web-verificada.jpg' })
  await browser.close()
})()
