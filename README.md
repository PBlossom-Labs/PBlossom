<p align="center">
  <img src="./assets/logo.svg" width="132" alt="PBlossom Logo"/>
</p>

<h1 align="center">PBlossom</h1>
<p align="center"><em>Ancient Wisdom, Modern Elegance</em></p>

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Web-7C9CAE?style=flat-square" alt="Platform Web"/>
  <a href="https://pblossom.art/"><img src="https://img.shields.io/badge/Web-打开网页版-DA7756?style=flat-square&logo=googlechrome&logoColor=white" alt="Web"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-228B22?style=flat-square&logo=github&logoColor=white" alt="License"/></a>
</p>

PBlossom 是一款开源的历法与排盘工具。你可以在浏览器中查历、排盘和分享记录，也可以让 AI 调用接口排盘，再对照原盘解读。

[打开排盘](https://pblossom.art/) · [查看时令](https://pblossom.art/?s=1&p=calendar) · [使用 AI](#和-pblossom-对话) · [开发者指南](#开发者指南) · [界面展示](#界面展示) · [本地运行](#本地运行与开发) · [许可](#许可)

## 开始使用

在「今朝」选择排盘方法。默认使用当前时间，也可以在高级设置中指定时刻。查历请打开「时令」。

| 功能 | 输入 | 主要结果 |
| --- | --- | --- |
| 万年历 | 日期与时间 | 农历、四柱、藏干、节气与月历 |
| 梅花易数 | 三个正整数 | 本卦、互卦、变卦、动爻与体用 |
| 大六壬（Beta） | 起课时间，可选真太阳时校正 | 天地盘、四课、三传与课体 |
| 小六壬 | 时间或三个正整数 | 起课步骤与落宫 |

[打开梅花易数示例](https://pblossom.art/?pbc=PB1000G2085WTTY9C8D0C1GC083S1H6GV)　北京时间 2026 年 12 月 11 日 23:55:31，报数 6、1、3，得水天需，第三爻动，变水泽节。

### 保存与分享

- **记录**　排盘记录保存在当前浏览器的「往昔」。可以搜索卦名或备注，按年份、方法、标签和反馈筛选。换设备前可批量导出文本，再将文件拖入新设备上的网页版。
- **分享**　链接和二维码用于还原原盘。手动导出的完整编码（PBC）还可能包含问事、标签和反馈，分享前请检查内容。
- **界面与导出**　排盘结果和时令都能导出为图片。网页支持深色模式、主题色和五行标记，也可添加到手机主屏幕。

网页版为梅花易数和大六壬提供阶段评分（0–5 分）与候选时段。权重由项目设定，计算方法和出处见「常见问题」。评分、应期和 AI 解读仅供传统文化学习与研究参考。

## 和 PBlossom 对话

复制下方提示词，在末尾写下问题。已有盘面时，直接附上文字或截图。

```text
你是 PBlossom 易学助手。先了解我的问题，缺少关键信息再询问。普通聊天不起卦。已有盘面或继续追问时沿用原盘，除非我明确要求重起。

新排盘前先读 https://pblossom.art/llms.txt 并按说明实际调用 API，只传必要参数。默认用梅花易数，“六壬”指大六壬。核对同一次响应的 ok、type、input、data 和 replayUrl，列出盘面并原样附上 replayUrl。读不到说明或有效结果时停下，请我粘贴缺失内容，禁止模拟。只排盘时到此为止。

需要解读时，只读对应方法的说明。读不到就请我贴出正文。将解读与盘面分开。
梅花易数 https://pblossom.art/skills/meihua/SKILL.md
大六壬 https://pblossom.art/skills/liuren/SKILL.md
小六壬 https://pblossom.art/skills/xiaoliuren/SKILL.md
万年历 https://pblossom.art/skills/calendar/SKILL.md
```

**复算时请使用首次响应中的 `replayUrl`。** 重新打开随机链接会再次取数，按当前时间起课也可能得到不同结果。

<details>
<summary>AI 只能打开你提供的链接</summary>

将下面的提示和一个链接一起发给 AI。需要解读时，再附上问题和对应的解读说明。

```text
只请求一次下方链接，核对返回的 JSON，列出盘面并原样附上 replayUrl。读取失败就停，禁止模拟。
```

| 方法 | 直接请求 |
| --- | --- |
| 梅花易数 | [随机取数](https://pblossom.art/api/v1/calculate?type=meihua&random=true) · [报数示例](https://pblossom.art/api/v1/calculate?type=meihua&numbers=1,2,3) |
| 大六壬 | [此刻起课](https://pblossom.art/api/v1/calculate?type=liuren) |
| 小六壬 | [此刻起课](https://pblossom.art/api/v1/calculate?type=xiaoliuren) · [报数示例](https://pblossom.art/api/v1/calculate?type=xiaoliuren&numbers=1,2,3) |
| 万年历 | [查询此刻](https://pblossom.art/api/v1/calculate?type=calendar) |

自己报数时，把示例中的 `1,2,3` 换成你按顺序报出的三个数。问题写在对话里，网址只放排盘参数。

</details>

<details>
<summary>AI 无法访问网页</summary>

在[网页版](https://pblossom.art/)排盘，再把结果和所需说明贴给 AI。

[排盘接口](llms.txt) · [梅花易数](skills/meihua/SKILL.md) · [大六壬](skills/liuren/SKILL.md) · [小六壬](skills/xiaoliuren/SKILL.md) · [万年历](skills/calendar/SKILL.md)

</details>

## 开发者指南

| 任务 | 入口 |
| --- | --- |
| 在线排盘，获取 JSON | [HTTP API](compute.md#官网-http-api) · [OpenAPI](https://pblossom.art/openapi.json) |
| 接入 AI 助手 | [对话说明](SKILL.md) · [排盘说明](llms.txt) |
| 在浏览器中计算 | [浏览器计算页](compute.md#浏览器计算页) |
| 用 JavaScript 或 Python 离线排盘 | [PBlossom Core](https://github.com/WJSGZZ/PBlossom-Core) |
| 编解码 PBC | [格式规范与实现](https://github.com/WJSGZZ/pbcode) · [npm](https://www.npmjs.com/package/@wjsgzz/pbcode) |

网页版在浏览器中计算，HTTP API 在服务器上计算。两者使用同一套基础排盘规则。网页版沿用含评分和应期的 0.1.0 版，公开的 Core 0.2.0 提供基础排盘。历法使用覆盖 1898–2201 年、精确到分钟的节气表。大六壬可按经度和均时差校正真太阳时。

PBC 把一条记录编码为以 `PB1` 开头的文本，采用 Crockford Base32 和 bech32m 校验。

## 界面展示

示例取北京时间 2026 年 10 月 25 日 14:30。梅花易数报数 8、1、1，得地天泰，初爻动。大六壬同刻起课，得重审课。「往昔」展示的是演示记录。

### 电脑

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

排盘结果和时令都可以导出为图片。扫码可打开原盘，分享前请检查图中的备注和标签。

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

网页版基于 Vue 3 和 Canvas。用 Python 3 启动静态服务器即可本地排盘。以下命令不会启动官网 API。

```bash
git clone https://github.com/WJSGZZ/PBlossom.git
cd PBlossom
python3 -m http.server 8000 --bind 127.0.0.1
```

打开 [本地网页版](http://127.0.0.1:8000/)。

- `mp/` 由小程序源码生成。运行 `node scripts/sync-miniprogram.mjs <小程序目录>` 同步，网页版用词与开关见 `scripts/web-wording.mjs`。
- `app/` 包含浏览器适配与页面布局。修改后运行 `node scripts/stamp-assets.mjs` 更新静态资源版本。
- `assets/` 和 `vendor/` 存放字体、图标与第三方库。
- `app/stats.js` 使用 [GoatCounter](https://www.goatcounter.com) 统计页面类型、来源站点和屏幕宽度，不使用 Cookie，也不发送问事内容。清空站点代码可关闭统计。

## 名称与标志

PBlossom 取自 Plum Blossom（梅花），灵感来自梅花易数。标志将珊瑚橙的 P 与灰褐色的 B 叠在一起。

## 许可
代码采用 [MIT 许可](LICENSE)。分发时请保留版权声明和许可声明。

**名称与标志另有使用限制。** MIT 许可不涵盖 PBlossom 名称、`assets/logo.svg` 及其衍生图形与配色组合。未经同意，请勿将这些元素用于其他项目、产品或宣传，也请勿暗示衍生版本由本项目发布。发布修改版时，请使用自己的名称和标志。

- 字体取自思源宋体（Noto Serif SC），按 [SIL Open Font License 1.1](assets/fonts/OFL.txt) 分发。
- Vue 3 和 Kazuhiko Arase 的 [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 采用 MIT 许可。二维码库的版权声明保留在文件开头。
- 网页开关使用原生 checkbox 和 CSS。仓库保留的 [Puppertino 参考代码](vendor/puppertino/README.md) 采用 [MIT 许可](vendor/puppertino/LICENSE)。
