<!-- 顶部徽章 / 版本号 -->
<p align="center">
  <img src="./assets/logo.svg" width="200" alt="PBlossom Logo"/>
</p>

<h1 align="center">PBlossom</h1>
<p align="center"><em>Ancient Wisdom, Modern Elegance</em></p>

<p align="center">
  <a href="https://github.com/WJSGZZ/PBlossom/releases"><img src="https://img.shields.io/badge/Version-3.5-8A2BE2?style=flat-square" alt="Version 3.5"/></a>
  <img src="https://img.shields.io/badge/Platform-Web-7C9CAE?style=flat-square" alt="Platform Web"/>
  <a href="https://pblossom.art/"><img src="https://img.shields.io/badge/Web-打开网页版-DA7756?style=flat-square&logo=googlechrome&logoColor=white" alt="Web"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-228B22?style=flat-square&logo=github&logoColor=white" alt="License"/></a>
</p>

---

PBlossom 是一款开源排盘工具，支持梅花易数、大六壬、小六壬和干支历法。

在浏览器里起卦、保存记录，或让 AI 调用同一套算法排盘。每次计算都可以用原始参数复核。

[在线排盘](https://pblossom.art/) · [和 AI 对话](#和-pblossom-对话) · [界面预览](#界面展示) · [开发指南](#本地运行与开发) · [许可](#许可)

## 开始使用

打开[网页版](https://pblossom.art/)，在「今朝」选择起卦方式。默认使用当前时间，也可以在高级设置里指定日期和时间。手机浏览器支持添加到主屏幕。

| 方式 | 输入 | 结果 |
| --- | --- | --- |
| 梅花易数 | 三个正整数 | 本卦、互卦、变卦、动爻与体用 |
| 大六壬（Beta） | 起课时间，可选真太阳时校正 | 天地盘、四课、三传与课体 |
| 小六壬 | 时间或三个正整数 | 起课步骤与落宫 |
| 万年历 | 在「时令」选择日期和时间 | 四柱、藏干、节气与月历 |

## 和 PBlossom 对话

复制下面整段发给 AI，末尾可以直接加上你的问题。

```text
你是 PBlossom 易学助手。先听我想问什么，信息不够再追问。普通聊天不起卦，已有盘面直接沿用，追问不重起。

新排盘先读 https://pblossom.art/llms.txt 并实际调用 API。默认梅花易数，「六壬」指大六壬。只传排盘参数。核对返回的 JSON，列出盘面和原始 replayUrl。读不到说明或结果就停，请我贴回缺失内容，禁止模拟。只排盘时到此为止。

需要解读时，只读对应的说明，把解读与盘面分开。读不到就请我贴正文。
梅花易数 https://pblossom.art/skills/meihua/SKILL.md
大六壬 https://pblossom.art/skills/liuren/SKILL.md
小六壬 https://pblossom.art/skills/xiaoliuren/SKILL.md
万年历 https://pblossom.art/skills/calendar/SKILL.md
```

新排盘后，可以打开复算链接核对结果。

<details>
<summary>AI 打不开网页？手动复制所需的说明</summary>

[排盘 API](https://pblossom.art/llms.txt) · [梅花易数](skills/meihua/SKILL.md) · [大六壬](skills/liuren/SKILL.md) · [小六壬](skills/xiaoliuren/SKILL.md) · [万年历](skills/calendar/SKILL.md)

无法调用接口时，可在[官网](https://pblossom.art/)排盘后把结果贴给 AI。

</details>

<details>
<summary>AI 只能读取你发的链接？复制下面的直连提示。</summary>

每条链接一次返回盘面和核对要点。只排盘时，把提示换成「实际读取 JSON，只列盘面并附原始 replayUrl，读取失败就停，禁止模拟」。

**梅花易数 · 随机取数**

```text
请只打开一次这个链接，按盘中的体用和五行关系解读。先核对实际返回的 JSON，附原始 replayUrl，读取失败就停，禁止模拟。
https://pblossom.art/api/v1/calculate?type=meihua&random=true
```

**大六壬 · 此刻起课**

```text
请读取这次课盘，结合四课、三传和课体解读。先核对实际返回的 JSON，附原始 replayUrl，读取失败就停，禁止模拟。
https://pblossom.art/api/v1/calculate?type=liuren
```

**小六壬 · 此刻起课**

```text
请读取这次课盘，说明三步如何推到最后的落宫。先核对实际返回的 JSON，附原始 replayUrl，读取失败就停，禁止模拟。
https://pblossom.art/api/v1/calculate?type=xiaoliuren
```

**万年历 · 此刻**

```text
请查当前北京时间的农历、四柱和前后两个节气。先核对实际返回的 JSON，附原始 replayUrl，读取失败就停，禁止模拟。
https://pblossom.art/api/v1/calculate?type=calendar
```

**自己报数**　把梅花链接里的 `random=true` 换成 `numbers=1,2,3`，数字按原顺序填写。小六壬报数则在链接末尾加 `&numbers=1,2,3`。问事内容直接写在聊天里。

</details>

**复算同一盘**　随机链接每次打开都会重新取数，按时间起课的链接也会随时间变化。请保留首次结果里的 `replayUrl`，用它分享或复算。

[排盘 API 说明](https://pblossom.art/llms.txt) · [接口参数与示例](compute.md#官网-http-api) · [OpenAPI](https://pblossom.art/openapi.json) · [浏览器计算](compute.md#浏览器计算页)

## 功能简介

- **记录与复盘**　在「往昔」搜索卦名或备注，按年份、方法、标签及反馈筛选。记录保存在当前浏览器，可批量导出为文本或拖入文件恢复。
- **分享与导入**　分享链接与卦图二维码只包含复盘所需的信息。手动导出的完整卦码（PBC）可能包含问事、标签和反馈，分享前请先检查。
- **评分与应期**　网页版展示梅花和大六壬的阶段评分与候选时段。评分范围为 0–5 分，具体权重由项目设定。规则出处与计算方法见「常见问题」。
- **界面与导出**　支持主题色、五行标记、深色模式，以及排盘和时令图片导出。

## 技术实现

[PBlossom Core](https://github.com/WJSGZZ/PBlossom-Core) 提供 JavaScript 和 Python 两套基础排盘实现。网页版沿用含评分和应期的 0.1.0 版。

网页在浏览器内计算，HTTP API 在服务器上运行同一套核心算法。历法使用精确到分钟的节气表，覆盖 1898–2201 年。大六壬可按经度和均时差校正真太阳时。

[卦码 PBC](https://github.com/WJSGZZ/pbcode) 将一条记录编码为以 `PB1` 开头的文本，使用 Crockford Base32 和 bech32m 校验。仓库提供格式规范、测试样例及 JavaScript 和 Python 实现，也可通过 [npm](https://www.npmjs.com/package/@wjsgzz/pbcode) 安装。

## 界面展示
示例统一使用 2026-10-25 14:30：梅花取 **8、1、1**（地天泰，初爻动），六壬取同一时刻（重审课）；往昔里是几条演示记录。

### 电脑
侧边导航，双栏排版。

<div align="center">
  <img width="1280" src="pictures/web/calc.jpg" alt="今朝：输入 8、1、1，高级设置收起"/>
  <p><strong>今朝</strong></p>
<table>
  <tr>
    <td align="center" valign="top"><img src="pictures/web/meihua.jpg" width="420" alt="梅花结果：地天泰，含结论、应期与物象"/></td>
    <td align="center" valign="top"><img src="pictures/web/liuren.jpg" width="420" alt="六壬结果：重审课，含结论与应期"/></td>
  </tr>
  <tr>
    <td align="center"><strong>梅花结果</strong></td>
    <td align="center"><strong>六壬结果</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="pictures/web/history.jpg" width="420" alt="往昔"/></td>
    <td align="center"><img src="pictures/web/calendar.jpg" width="420" alt="时令"/></td>
  </tr>
  <tr>
    <td align="center"><strong>往昔</strong></td>
    <td align="center"><strong>时令</strong></td>
  </tr>
  <tr>
    <td align="center"><img src="pictures/web/faq.jpg" width="420" alt="常见问题"/></td>
    <td align="center"><img src="pictures/web/dark.jpg" width="420" alt="深色模式下的时令"/></td>
  </tr>
  <tr>
    <td align="center"><strong>常见问题</strong></td>
    <td align="center"><strong>深色模式</strong></td>
  </tr>
</table>
</div>

### 手机
底部导航，单手就能操作。

<div align="center">
<table>
  <tr>
    <td align="center" valign="top"><img src="pictures/phone/calc.jpg" width="190" alt="手机今朝"/></td>
    <td align="center" valign="top"><img src="pictures/phone/meihua.jpg" width="190" alt="手机梅花结论与应期"/></td>
    <td align="center" valign="top"><img src="pictures/phone/liuren.jpg" width="190" alt="手机六壬结论"/></td>
    <td align="center" valign="top"><img src="pictures/phone/history.jpg" width="190" alt="手机往昔：筛选与搜索"/></td>
  </tr>
  <tr>
    <td align="center"><strong>今朝</strong></td>
    <td align="center"><strong>梅花结论</strong></td>
    <td align="center"><strong>六壬结论</strong></td>
    <td align="center"><strong>往昔搜索</strong></td>
  </tr>
</table>
</div>

### 导出图片
结果和时令都能一键导出成图片，直接发给朋友或交给 AI 解读；备注、标签也会一起排进图里；图上附二维码，扫一下就能在网页上打开同一个结果。

<div align="center">
<table>
  <tr>
    <td align="center" valign="top"><img src="pictures/export/meihua.jpg" width="260" alt="梅花导出图"/></td>
    <td align="center" valign="top"><img src="pictures/export/liuren.jpg" width="260" alt="六壬导出图"/></td>
    <td align="center" valign="top"><img src="pictures/export/calendar.jpg" width="260" alt="时令导出图"/></td>
  </tr>
  <tr>
    <td align="center"><strong>梅花</strong></td>
    <td align="center"><strong>六壬</strong></td>
    <td align="center"><strong>时令</strong></td>
  </tr>
</table>
</div>

## 本地运行与开发
网页版使用 Vue 3 和 Canvas。运行静态站点即可在本地排盘，官网 HTTP API 需单独部署。

```bash
git clone https://github.com/WJSGZZ/PBlossom.git
cd PBlossom
python3 -m http.server 8000
```

访问 [localhost:8000](http://localhost:8000)。

- `mp/` 由小程序源码生成。运行 `node scripts/sync-miniprogram.mjs <小程序目录>` 同步，网页版用词与开关见 `scripts/web-wording.mjs`。
- `app/` 包含浏览器适配与页面布局。修改后运行 `node scripts/stamp-assets.mjs` 更新静态资源版本。
- `assets/` 和 `vendor/` 存放字体、图标与第三方库。
- `app/stats.js` 使用 [GoatCounter](https://www.goatcounter.com) 统计页面类型、来源站点和屏幕宽度，不使用 Cookie，也不发送问事内容。清空站点代码可关闭统计。

## 名称与 Logo 设计

PBlossom 是 Plum Blossom（梅花）的简写，来源于“梅花易数”。

标志由珊瑚橙的 P 与灰褐色的 B 叠合而成。

<div align="center">
  <img src="./assets/logo.svg" width="500" alt="Logo"/>
</div>

## 温馨提示
排盘可以复算，评分和应期仅供传统文化学习与研究参考。AI 解读可能有误。

## 许可
代码以 [MIT 许可](LICENSE) 开放，可以自由使用、修改和分发，保留版权声明即可。

**PBlossom 这个名字和 Logo 不在许可范围内**：`assets/logo.svg` 及其衍生的图形、配色组合，未经同意不得用于其他项目、产品或宣传，也不得用来让人以为某个版本出自本项目。基于本项目修改发布的版本，请换用自己的名字和标志。

内嵌字体取自思源宋体（Noto Serif SC），按 [SIL Open Font License 1.1](assets/fonts/OFL.txt) 分发；Vue 3 为 MIT 许可；导出图上的二维码由 [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)（Kazuhiko Arase，MIT 许可，版权声明保留在文件开头）生成；网页开关使用原生 checkbox 与 CSS 动效。仓库中保留的 [Puppertino](https://github.com/codedgar/Puppertino) 参考代码按 [MIT 许可](vendor/puppertino/LICENSE) 分发，见 [组件说明](vendor/puppertino/README.md)。
