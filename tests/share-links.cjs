const assert = require('node:assert/strict')
const { chromium } = require('playwright')

const testUrl = process.env.TEST_URL || 'http://127.0.0.1:8766/'
const official = 'https://pblossom.art/'

;(async () => {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
    await page.goto(testUrl)
    await page.waitForFunction(() => window.__page)
    for (const params of [{ pbc: 'PB1TEST' }, { s: 'calendar', d: '2026-10-25' }]) {
      const query = new URLSearchParams(params).toString()
      await page.evaluate(parameters => {
        window.__page.getShareLinkParams = () => parameters
        wx.setClipboardData = ({ data }) => { window.copiedShareLink = data }
        window.__page.openResultMenu()
      }, params)
      await page.getByRole('menuitem', { name: '分享链接' }).click()
      assert.equal(await page.evaluate(() => window.copiedShareLink), official + '?' + query)
      await page.getByRole('menu').waitFor({ state: 'detached' })
      const parts = await page.evaluate(() => {
        const createQr = window.qrcode
        const pieces = []
        window.qrcode = (...args) => {
          const qr = createQr(...args)
          const addData = qr.addData
          qr.addData = (text, mode) => {
            pieces.push([text, mode])
            return addData(text, mode)
          }
          return qr
        }
        try {
          window.__page._ownShareCode({ dark: false })
        } finally {
          window.qrcode = createQr
        }
        return pieces
      })
      assert.deepEqual(parts, params.pbc
        ? [[official + '?qr=', 'Byte'], [params.pbc, 'Alphanumeric']]
        : [[official + '?' + query, 'Byte']])
    }
    console.log('分享链接及卦码、普通参数两种海报二维码均指向 PB 官网')
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
