const { chromium } = require('playwright-core')
const pptxgen = require('pptxgenjs')
const fs = require('fs')

const notes = [...fs.readFileSync('slides.md', 'utf8').matchAll(/<!--([\s\S]*?)-->/g)]
  .map(m => m[1].trim())

;(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
  })
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 })
  await page.goto('http://localhost:3030', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2600)
  await page.evaluate(() => document.fonts.ready)
  await page.addStyleTag({ content: '.audio-dock{display:none!important}' })

  for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowLeft')
  await page.waitForTimeout(1400)

  const pptx = new pptxgen()
  pptx.defineLayout({ name: 'CUSTOM_16_9', width: 13.333, height: 7.5 })
  pptx.layout = 'CUSTOM_16_9'
  pptx.title = 'Fundamentos del control'
  pptx.subject = 'Concepto, importancia y principios'
  pptx.author = 'Alexander Martínez González, Omar Perrusquia Alegría, Adrian Alejandro Cruz Vélez, Sebastian Solorio Barrón, Luis Fernando Garfías Romero'
  pptx.company = 'Equipo 04'

  const total = await page.evaluate(() => document.querySelectorAll('.slidev-page').length)
  for (let i = 0; i < total; i++) {
    const shot = await page.screenshot({ type: 'png' })
    const slide = pptx.addSlide()
    slide.addImage({
      data: `data:image/png;base64,${shot.toString('base64')}`,
      x: 0, y: 0, w: '100%', h: '100%',
    })
    if (notes[i]) slide.addNotes(notes[i])
    console.log('captured slide', i + 1)
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(1700)
  }

  await browser.close()
  await pptx.writeFile({ fileName: 'Fundamentos-del-control.pptx' })
  console.log('pptx written')
})()
