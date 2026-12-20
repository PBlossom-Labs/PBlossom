// 需安装 Playwright。TEST_URL 可指向任意静态预览服务器。
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const base = process.env.TEST_URL || 'http://127.0.0.1:8766/'
const now = new Date('2026-12-20T12:00:00Z')
const deadline = '2026-12-20T13:00'
const question = '今晚能在书桌指定抽屉找到虚构蓝封面书吗？'
const criteria = '检查指定抽屉。截止前找到算是，查过仍没找到算否。'
const evidence = '虚构本地备注，不放入分享摘要。'

;(async () => {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    for (const width of [390, 1280]) {
      const context = await browser.newContext({ timezoneId: 'UTC', viewport: { width, height: 800 } })
      try {
        const page = await context.newPage()
        const errors = []
        const requests = []
        page.on('pageerror', error => errors.push(error.message))
        page.on('request', request => requests.push(request))
        await page.clock.setFixedTime(now)
        await page.goto(base)
        await page.waitForFunction(() => window.__page)
        const tab = (name) => page.locator('.tab, .web-side-btn').and(page.getByLabel(name, { exact: true })).filter({ visible: true })
        const modal = page.locator('dialog.web-case-review')
        const openReview = async () => {
          await page.locator('.circle-btn').filter({ has: page.locator('.icon-more') }).filter({ visible: true }).click()
          await page.getByRole('menuitem', { name: '卦例复核' }).click()
          await modal.waitFor({ state: 'visible' })
        }
        const closeReview = async () => {
          await modal.getByRole('button', { name: '关闭' }).click()
          await modal.waitFor({ state: 'detached' })
        }
        const checkStatus = async (expected) => {
          assert.equal(await modal.getByText('复核状态', { exact: true }).locator('xpath=following-sibling::dd[1]').textContent(), expected)
        }

        const numberInputs = page.locator('.tile-input:visible')
        for (let i = 0; i < 3; i++) await numberInputs.nth(i).fill(String(i + 1))
        await page.locator('.primary-btn:visible').click()
        await page.waitForFunction(() => window.__page.getCurrentCastRecord()?.type === 'meihua')
        await openReview()
        await modal.locator('[name=question]').fill(question)
        await modal.locator('[name=deadline]').fill(deadline)
        await modal.locator('[name=criteria]').fill(criteria)
        await modal.locator('[name=prediction]').selectOption('yes')
        await modal.getByRole('checkbox').check()
        await modal.getByRole('button', { name: '锁定判断' }).click()
        await modal.getByText('判断已锁定。', { exact: true }).waitFor()
        await checkStatus('未到期')
        assert.equal(await modal.locator('[name=question], [name=deadline], [name=criteria], [name=prediction], [name=outcome]').count(), 0)
        await closeReview()

        await page.reload()
        await tab('往昔').click()
        await page.locator('.history-row:visible').click()
        await openReview()
        assert.equal(await modal.getByText(question, { exact: true }).count(), 1)
        assert.equal(await modal.getByText(criteria, { exact: true }).count(), 1)
        await checkStatus('未到期')
        await closeReview()

        await page.clock.setFixedTime(new Date('2026-12-20T13:00:00Z'))
        await openReview()
        await checkStatus('待回填')
        await modal.locator('[name=evidence]').fill(evidence)
        for (const [value, status] of [['unverified', '未核验'], ['no', '不符'], ['yes', '符合']]) {
          await modal.locator('[name=outcome]').selectOption(value)
          await modal.getByRole('button', { name: '保存回填' }).click()
          await modal.getByText('回填已保存。', { exact: true }).waitFor()
          await checkStatus(status)
          assert.equal(await modal.locator('[name=evidence]').inputValue(), evidence)
        }
        const shared = await page.evaluate(() => window.__page.getShareLinkParams())
        assert.deepEqual(Object.keys(shared), ['pbc'])
        assert.match(shared.pbc, /^PB1/)
        assert(!shared.pbc.includes(question))

        await page.evaluate(() => {
          wx.setClipboardData = ({ data, success }) => {
            window.copiedReview = data
            success()
          }
        })
        await modal.getByRole('button', { name: '预览复核摘要' }).click()
        const summary = modal.getByRole('textbox', { name: '分享内容' })
        const raw = await summary.inputValue()
        assert(raw.includes(question) && raw.includes('实际结果：是') && raw.includes('复核状态：符合'))
        assert(!raw.includes(evidence))
        const redacted = raw.replace(question, '隐去具体问题')
        await summary.fill(redacted)
        await modal.getByRole('button', { name: '复制摘要' }).click()
        await modal.getByText('摘要已复制。', { exact: true }).waitFor()
        assert.equal(await page.evaluate(() => window.copiedReview), redacted)
        await modal.getByRole('button', { name: '返回' }).click()
        page.once('dialog', (confirmation) => confirmation.accept())
        await modal.getByRole('button', { name: '删除复核' }).click()
        await modal.waitFor({ state: 'detached' })
        await openReview()
        assert.equal(await modal.locator('[name=question]').inputValue(), '')
        assert.equal(await page.evaluate(() => window.__page.getCurrentCastRecord()?.type), 'meihua')
        await closeReview()

        await tab('常见问题').click()
        const faq = page.locator('.faq-item').filter({ hasText: '怎样做「卦例复核」？' })
        await faq.locator('.faq-head').click()
        for (const example of ['找书', '等消息', '等包裹']) await faq.getByText(new RegExp(example)).waitFor()
        for (const request of requests) {
          const url = decodeURIComponent(request.url())
          const body = decodeURIComponent(request.postData() || '')
          for (const privateText of [question, criteria, evidence]) {
            assert(!url.includes(privateText) && !body.includes(privateText), '复核内容留在本机')
          }
        }
        assert.deepEqual(errors, [])
        console.log(`${width}px: 复核锁定、往昔恢复、到期回填、预览复制及 FAQ 三例通过`)
      } finally {
        await context.close()
      }
    }
  } finally {
    await browser.close()
  }
})().catch(error => { console.error(error); process.exitCode = 1 })
