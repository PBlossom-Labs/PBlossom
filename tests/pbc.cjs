// PBC 卦码：docs/pbc-spec.md §10.1 的固定样例，用公开的参考实现 docs/pbc/cast-code.js 核对。
// 规范文档里的样例表和这里的输入一一对应，任何一边改了都会失败。运行：node tests/pbc.cjs
const assert = require('assert')
const fs = require('fs')
const path = require('path')
const pbc = require('../docs/pbc/cast-code.js')

const T = { y: 2026, mo: 12, d: 10, h: 14, mi: 3, s: 27 }
const VECTORS = [
  [{ method: 'meihua', time: T, numbers: [3, 8, 5] }, 'PB1000G2085VV2DBC8D0C1G620510QD68'],
  [{ method: 'meihua', time: T, numbers: [3, 8, 5], question: '这次面试能不能过', tags: ['事业'], accuracy: '部分' }, 'PB1000G2085VV2DBC8D0C1G620580CEHFWSWTPA3TCXMBMAZ5F8GEYY9E4DX21VVT5ZGX0G20J30410S4WA6C'],
  [{ method: 'liuren', time: { y: 2026, mo: 12, d: 10, h: 23, mi: 15, s: 0 }, longitude: 120.86, overrides: { monthGeneral: '丑', hourBranch: null, nobleMode: 'night' } }, 'PB1000G6085X34XKC8D0G1YSF010M1G4002V60FCS'],
  [{ method: 'xiaoliuren', time: { y: 2026, mo: 2, d: 17, h: 0, mi: 30, s: 0 } }, 'PB1000G4085J3D9V68DKQREZ0'],
  [{ method: 'xiaoliuren', time: { y: 2026, mo: 2, d: 17, h: 0, mi: 30, s: 0 }, numbers: [7, 0, 12345] }, 'PB1000G4085J3D9V68D0C20E05SC0J6DQJN'],
  [{ method: 'liuren', time: { y: 1988, mo: 7, d: 1, h: 10, mi: 0, s: 0 }, offset: 540 }, 'PB1000G6085R25DQB04081BG20REKEHY'],
  [{ method: 'meihua', time: { y: -500, mo: 3, d: 1, h: 6, mi: 0, s: 0 }, numbers: [1, 2, 3] }, 'PB1000G2086QZNF7PE40G1G60820C53HZ0N'],
  [{ method: 'meihua', time: { y: 0, mo: 2, d: 29, h: 12, mi: 0, s: 0 }, numbers: [0, 0, 0] }, 'PB1000G2086ZYNB14PF0C1G6000008PH8NM'],
  [{ method: 'liuren', time: { y: 2000, mo: 1, d: 1, h: 0, mi: 0, s: 0 }, longitude: -73.99, overrides: { monthGeneral: '亥', hourBranch: '子', nobleMode: 'day' } }, 'PB1000G6085G27EN1G70G1CTWR50C60208HXFWB4'],
  [{ method: 'xiaoliuren', time: { y: 2026, mo: 5, d: 5, h: 5, mi: 5, s: 5 }, tags: ['考研', '寻物', '感情'] }, 'PB1000G4085GBNCQ7RD840M2GG6X2087SX0JG5D48MH'],
]

VECTORS.forEach(([cast, want]) => {
  const got = pbc.encode(cast)
  assert.strictEqual(got, want, `固定样例变了：${JSON.stringify(cast)}`)
  const back = pbc.decode(got)
  assert.strictEqual(back.code, got)
  assert.strictEqual(pbc.encode(back.cast), got, '解码再编码要回到同一个码')
  assert.strictEqual(pbc.decode(pbc.format(got).toLowerCase()).code, got, '显示形式、小写也要认')
})

// 带问事的完整码和不带的，身份码相同
assert.strictEqual(pbc.identityOf(VECTORS[1][1]), VECTORS[0][1])

// 规范文档的样例表必须恰好是这些码
const spec = fs.readFileSync(path.join(__dirname, '..', 'docs', 'pbc-spec.md'), 'utf8')
const section = spec.slice(spec.indexOf('### 10.1'), spec.indexOf('### 10.2'))
const inDoc = [...section.matchAll(/`(PB1[0-9A-Z]+)`/g)].map((m) => m[1])
assert.deepStrictEqual(inDoc, VECTORS.map((v) => v[1]), '规范 §10.1 的样例表和测试不一致')

// §9 的逐字节拆解
const bytes = pbc._internal.fieldsToBytes(pbc._internal.castToFields(VECTORS[0][0]))
assert.strictEqual(Buffer.from(bytes).toString('hex').replace(/(..)/g, '$1 ').trim(), '00 01 01 01 05 de c4 d5 b1 0d 03 03 03 08 05')
assert.ok(spec.includes('00 01 01 01 05 de c4 d5 b1 0d 03 03 03 08 05'), '规范 §9 的字节和实现不一致')

// 抄错一位：拒收，并指出位置
const typo = VECTORS[0][1].slice(0, 12) + (VECTORS[0][1][12] === 'X' ? 'Y' : 'X') + VECTORS[0][1].slice(13)
assert.throws(() => pbc.decode(typo), (e) => e.code === 'checksum' && e.position === 12)

console.log(`PBC 固定样例 ${VECTORS.length} 条全部通过`)
