// Renders cv-source/cv.html to public/Ayo-Gegeoju-CV.pdf.
// Needs Playwright with Chromium and the Inter font installed locally.
const path = require('path')
const { chromium } = require('playwright')

;(async () => {
  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.goto('file://' + path.join(__dirname, 'cv.html'))
  await page.pdf({
    path: path.join(__dirname, '..', 'public', 'Ayo-Gegeoju-CV.pdf'),
    format: 'Letter',
    preferCSSPageSize: true,
    printBackground: true
  })
  await browser.close()
})()
