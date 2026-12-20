# 排盘接口与浏览器计算

[排盘 API 说明](https://pblossom.art/llms.txt) · [OpenAPI](https://pblossom.art/openapi.json)

## 获取排盘说明

用户可以直接复制[对话提示词](README.md#和-pblossom-对话)。支持加载文件的工具也可读取[完整角色说明](https://pblossom.art/SKILL.md) 或 [GET /api/v1/skill](https://pblossom.art/api/v1/skill)。程序可直接按 [API 说明](https://pblossom.art/llms.txt) 排盘。需要解读时才读取对应方法的 Skill，已有盘面无需重起。

用户未指定起卦方法时，按 API 说明选择梅花易数。为兼容已有客户端，计算接口省略 `type` 仍返回万年历。

## 官网 HTTP API

用 GET 请求 `https://pblossom.art/api/v1/calculate`。服务器计算后直接返回 JSON，适合命令行或能读取外部链接的 AI 工具。[复制四种调用示例](README.md#和-pblossom-对话)。

| 计算类型 | 请求示例 | 该类型的参数 |
| --- | --- | --- |
| 梅花 | [梅花 1、2、3](https://pblossom.art/api/v1/calculate?type=meihua&numbers=1%2C2%2C3&datetime=2026-10-25T06%3A30%3A00Z) | `type=meihua`，传 `numbers` 或 `random=true`，二选一 |
| 大六壬 | [大六壬（此刻）](https://pblossom.art/api/v1/calculate?type=liuren) | `type=liuren`，可选 `longitude`、`monthGeneral`、`hourBranch`、`nobleMode` |
| 小六壬 | [小六壬（此刻）](https://pblossom.art/api/v1/calculate?type=xiaoliuren) | `type=xiaoliuren`，可选 `numbers`，省略报数时按时间起课 |
| 万年历 | [万年历（此刻）](https://pblossom.art/api/v1/calculate?type=calendar) | `type=calendar`，省略 `type` 也会查万年历 |

四种计算都可省略 `datetime`，由服务器取接到请求的时刻，按北京时间（UTC+08:00）排盘。指定时间时，传带时区的 `datetime`。例如 `2026-10-25T06:30:00Z` 与 `2026-10-25T14:30:00+08:00` 表示同一时刻。把后者放进 URL 时，正号应编码为 `%2B`。复算请直接打开返回的 `replayUrl`。它固定原始时刻、数字和选项。涉及报数时，`numbers` 是三个用英文逗号分隔的正安全整数。

梅花随机起卦使用 [random=true](https://pblossom.art/api/v1/calculate?type=meihua&random=true)，每次请求都会重新取三个 1–120 的整数，允许重复。请保留第一次成功的结果。`input.numberSource` 标明数字来自服务端随机取数（`random`）或请求参数（`supplied`）。

大六壬的 `longitude` 为十进制度数，范围 −180 到 180，东经为正，传入时启用真太阳时校正。需要手动指定月将或占时时，分别用 `monthGeneral` 和 `hourBranch`，值为一个地支。需要指定昼贵或夜贵时，用 `nobleMode=day` 或 `nobleMode=night`。这些参数都可省略，由排盘规则自动处理。

成功时返回 HTTP 200，JSON 包含 `ok: true`、`type`、`algorithmVersion`、`input`、`data`、`guide` 和 `replayUrl`。`guide` 是与此次计算对应的字段核对说明，AI 可直接使用这一次响应。若卦码能完整复现盘面，还会返回 `pbc`（卦码）和 `webUrl`（网页版链接）。

梅花示例的 `data` 中，`互卦` 为「风火家人」，同时返回 `体互` 为「巽」、`用互` 为「离」。

`体用关系` 表示本卦的体与用谁生谁、谁克谁，五行相同则为比和。`五行关系` 固定以本卦的体卦为参照，逐项比较用卦、体互、用互和变用。

参数错误返回 HTTP 400，JSON 的 `error.message` 会说明原因。接口只接收排盘参数，请把问事原文留在聊天里。

## 浏览器计算页

浏览器执行 JavaScript 后，`compute.html` 呈现 JSON，也可以直接调用浏览器函数获得对象。下方参数和读取方式适用于这个页面。

### 带参数打开

将示例路径接在官网地址后，例如 `https://pblossom.art/compute.html`。

```text
compute.html?type=meihua&numbers=1,2,3&date=2026-10-25&time=14:30&timezone=Asia/Shanghai
compute.html?type=xiaoliuren&numbers=1,2,3&date=2026-10-25&time=14:30&timezone=Asia/Shanghai
compute.html?type=calendar&date=2026-10-25&time=14:30&timezone=Asia/Shanghai
compute.html?type=liuren&date=2026-10-25&time=14:30&timezone=Asia/Shanghai&longitude=120.86
```

| 参数 | 说明 |
| --- | --- |
| `type` | `meihua`、`liuren`、`xiaoliuren`、`calendar`；默认 `calendar` |
| `date` | `YYYY-MM-DD`，在 timezone 指定的时区中解释；省略时取该时区当天日期 |
| `time` | `HH:mm` 或 `HH:mm:ss`；梅花、大六壬和小六壬指定 date 时须同时提供 time；万年历只传 date 时用当地正午 12:00:00 |
| `timezone` | IANA 时区，例如 `Asia/Shanghai`、`America/Los_Angeles`；也接受固定偏移 `UTC+08:00`。省略时使用浏览器时区 |
| `datetime` | 带偏移的完整时间，例如 `2026-10-25T14:30:00+08:00` 或 `2026-10-25T06:30:00Z`；与 date/time 二选一。推荐 AI 使用 |
| `numbers` | 梅花必填，小六壬可选。用英文逗号分隔三个正的安全整数 |
| `question` | 三种排盘的可选备注，最多 2000 字符；不对文字作自动起卦或解读 |
| `longitude` | 大六壬可选，经度 -180 至 180，东经为正；提供时启用真太阳时校正，不调用设备定位 |
| `monthGeneral` | 大六壬可选，指定月将，一个地支 |
| `hourBranch` | 大六壬可选，指定占时，一个地支 |
| `nobleMode` | 大六壬可选，指定贵人：`day` 昼贵，`night` 夜贵；省略时自动选择 |

不传 `date`、`time`、`datetime` 时，每次调用使用浏览器设备的当前时刻。浏览器时区通过系统设置取得，不使用定位权限。Agent 的浏览器时区可能不同于用户，应优先传入明确的 `datetime`，或传 `date`、`time`、`timezone`。

示例：洛杉矶的 `2026-10-24 23:30`（`timezone=America/Los_Angeles`）与北京时间 `2026-10-25 14:30` 是同一时刻，计算结果一致。`datetime=2026-10-25T14:30:00%2B08:00` 也表示这个时刻；URL 中的正号必须编码为 `%2B`，可用 URLSearchParams 自动处理。

时区用于确定真实时刻，算法继续以**北京时间固定 UTC+8**为基准计算农历、干支与节气；不会把美国钟面时间当成北京时间。JSON 的 `input.date/time/timezone` 保留用户时间语境，`input.instant` 给出 UTC 时间，`input.calculation` 给出算法采用的北京时间。`data` 中日期和干支均属于这一计算基准，不代表美国当地日期的单独历法规则。IANA 时区遵循历史夏令时，固定 UTC+8 则不采用夏令时。

夏令时跳过的钟面时间返回错误；回拨时重复出现的钟面时间也返回错误，须使用带明确偏移的 `datetime` 选择是哪一次。`datetime` 本身已带偏移；若同时提供 timezone，后者只控制 `input` 的时间显示语境。

换算后的北京时间支持范围为 1900-01-01 00:00:00 至 2100-12-31 22:59:59；23 点日柱按次日计。大六壬启用经度校正时，日期限制为 1900-01-02 至 2100-12-29，为跨日校正留出数据边界。

备注或中文参数请用 URLSearchParams 编码。只有对应计算类型会使用的参数才有作用；未知参数名返回错误。

### Agent 读取方式

1. 用浏览器打开带参数链接。
2. 等待 `html[data-state="ready"]` 或 `html[data-state="error"]` 出现，二者都表示计算已结束。
3. 页面只呈现 JSON。读取 `#result` 的文本并解析 JSON；若可执行浏览器 JavaScript，直接读取 `window.pblossomResult`。

成功结果为 `{ ok: true, type, input, data }`。失败结果为 `{ ok: false, type, error: { code, message } }`。参数错误是页面内的 JSON 状态，不是 HTTP 400。`input` 包含输入时区、实际 UTC 时刻及 `calculation` 中的计算基准。

`data` 只保留排盘结果，不返回界面样式、干支拆字、五行常识说明或重复报告：

- 梅花：`四柱`、`本卦`、`互卦`、`变卦`、`动爻`、`体卦`、`用卦`、`体互`、`用互`、`体用关系`、`五行关系`。
- 小六壬返回 `农历`、`起法`、`三步` 和 `落宫`。
- 大六壬：`四柱`、`农历`、`月将`、`占时`、`贵人`、`旬`、`空亡`、`天地盘`、`天将`、`四课`、`三传`、`课体`；启用经度校正时另有 `真太阳时`。天地盘与天将均以地盘地支为键，四课按一至四课排列，三传按初、中、末传排列。
- 万年历：`农历`、`四柱`、`节气`（`前`、`后`）。

例如梅花的 `data`：

```json
{
  "四柱": "丙午 戊戌 壬申 丁未",
  "本卦": "天泽履",
  "互卦": "风火家人",
  "变卦": "乾为天",
  "动爻": 3,
  "体卦": "乾",
  "用卦": "兑",
  "体互": "巽",
  "用互": "离",
  "体用关系": "比和",
  "五行关系": {
    "本卦": "体卦乾金与用卦兑金比和",
    "体互": "体卦乾金克体互巽木",
    "用互": "用互离火克体卦乾金",
    "变卦": "体卦乾金与变用乾金比和"
  }
}
```

### 同一页面连续计算

Agent 不必每次重新打开页面。等待入口加载后，在浏览器执行：

```javascript
window.PBlossomCompute.calculate({
  type: 'meihua', numbers: [1, 2, 3],
  datetime: '2026-10-25T14:30:00+08:00', question: '示例备注'
})
```

函数同步返回普通结果对象，不保存、不改变页面。`PBlossomCompute.run(params)` 另外会把结果显示在页面、更新 `window.pblossomResult` 和 `data-state`，并发出 `pblossom:result` 事件。每次调用都重新计算；不会复用上次的输入或把结果写入主站历史。

本页的“不保存”指应用不持久化输入和结果；不控制浏览器自身对访问网址的历史记录。
