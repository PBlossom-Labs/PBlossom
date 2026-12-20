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

<p>
PBlossom 把《梅花易数》、大六壬、小六壬等古籍里的起卦与排盘规则，逐条写成程序：干支历法、节气、真太阳时、卦象推演、四课三传都由代码计算，结论按原书的体用生克、旺衰规则量化成分数。算法写在常见问题里，代码全部公开，每一步都能核查。
每一卦还能存成一行开放格式的卦码（PBC），可分享、导入、交给 AI，也能成批拿去研究。
</p>

<p align="center">
  <a href="#开始使用">开始使用</a> &nbsp;|&nbsp;
  <a href="#功能简介">功能简介</a> &nbsp;|&nbsp;
  <a href="#技术实现">技术实现</a> &nbsp;|&nbsp;
  <a href="#ai-与-agent-调用">AI 与 Agent 调用</a> &nbsp;|&nbsp;
  <a href="#界面展示">界面展示</a> &nbsp;|&nbsp;
  <a href="#本地运行与开发">本地运行与开发</a> &nbsp;|&nbsp;
  <a href="#名称与-logo-设计">名称与 Logo 设计</a> &nbsp;|&nbsp;
  <a href="#温馨提示">温馨提示</a> &nbsp;|&nbsp;
  <a href="#许可">许可</a>
</p>

## 开始使用
- [打开官网](https://pblossom.art/)可在电脑和手机浏览器使用。手机上可以添加到主屏幕。
- **AI / Agent** 可[复制提示词调用官网排盘 API](#梅花排盘提示词)，读取 JSON 排盘结果。

记录只保存在你自己的浏览器里，不会上传。

## 功能简介
- **今朝** (Present)：三种方法任选，默认按当前时间，也可在高级设置中指定日期和时间，复现历史卦例。
  - **梅花**：三个数起卦，推演本卦、变卦、互卦，以及它们与年月日时干支的生克关系。
  - **小六壬**：按时间或三个数落宫。
  - **六壬**（Beta）：大六壬排盘，支持真太阳时校正，给出天地盘、四课、三传与课体。
- **结论与应期**（网页版）：把原书的断法量化计算——梅花按体用、互卦、变卦与四令旺衰，六壬按干支上神、三传与天将，各算一个 0–5 分，画出现状、过程、结果三段走势；应期按原书的取数规则列出几个时段。六壬另看快慢、已过未过、新旧，梅花另有八卦物象。每条规则的出处和权重写在常见问题里。
- **标签与反馈**：每一卦可以选一个标签（感情、事业、钱财、健康、学业、出行、寻物）、写一句备注，事后再记下“符合 / 部分 / 不符”。
- **往昔** (History)：梅花、小六壬、六壬的记录统一保存；可按方法、年份、反馈、标签筛选，也能搜索备注、卦名和标签。手机上长按、电脑上右键点按可删除。
- **卦码 PBC**：一卦对应一行以 `PB1` 开头的字母和数字，含问事、标签和反馈；分享链接和导出图上的二维码只带卦本身，不带这些私人内容。复制给别人，对方在往昔里“从剪贴板导入”就能看到同一卦；全部记录也能一次复制或导出成 .txt，电脑上可以直接把 .txt 拖进网页导入。卦码是公开格式，别的程序也能读写，规范和参考实现在独立的仓库 [pbcode](https://github.com/WJSGZZ/pbcode)。
- **时令** (Seasons)：任选日期时间，查看四柱干支、藏干、节气与月历，支持真太阳时。
- **常见问题** (FAQ)：使用说明、AI 解读提示词、算法说明，以及主题色、五行标记、深色模式（跟随系统 / 浅色 / 深色）等外观设置。
- **导出与分享**：结果和时令都能导出为图片；网页版还可以复制一条链接，对方打开就能看到同一卦。

## 技术实现
- **原典规则的程序化**：起卦、互变、体用、四课三传、课体都按原书逐条实现。结论分数的方向与轻重次序取自原文（如《梅花易数》体用总诀、衰旺论，六壬“日上生日百事吉”等），具体权重原书没有，由本项目设定并公开，可以复算、可以质疑。
- **历法**：节气、中气表覆盖 1898–2201 年，精确到分钟，压缩存储后用 SHA-256 核对与原表逐字一致；六壬支持按经度和均时差换算真太阳时。
- **开放格式 PBC**：一卦编码成一行 Crockford Base32 文本，带 bech32m 校验，抄错一位能查出来；字段分“卦本身”和“私人备注”两层，分享只带前者。规范、测试样例和 JavaScript / Python 两种实现独立开源在 [pbcode](https://github.com/WJSGZZ/pbcode)，并以 [`@wjsgzz/pbcode`](https://www.npmjs.com/package/@wjsgzz/pbcode) 发布到 npm（GitHub Actions 自动发布，附来源证明）。
- **同一套算法**用在 Vue 3 网页和官网的排盘 API。网页在浏览器中计算，独立的 API 接收参数并返回 JSON。
- **测试**：26 个自动测试脚本覆盖排盘、历法、评分、卦码、数据迁移（升级不丢记录）和导出图几何——1352 张导出图逐张检查居中、对齐、不压线。
- **技术栈**：JavaScript、Vue 3、WXML/WXSS 模板、Canvas 绘图、思源宋体子集、qrcode-generator、GoatCounter（无 Cookie 统计）。

## AI 与 Agent 调用

能打开外部链接并读取响应的 AI 工具，可以通过 HTTP GET 请求官网排盘 API。接口直接返回 JSON。

### 梅花排盘提示词

把下面这段复制给能读取链接的 AI 工具。可以自己报数，也可以让 AI 代取。想先看看接口返回什么，可以打开 [梅花示例](https://pblossom.art/api/v1/calculate?type=meihua&numbers=1%2C2%2C3&datetime=2026-10-25T06%3A30%3A00Z)。

```text
请用 PBlossom 的梅花排盘 API 为我起卦，读取接口返回的 JSON。

1. 取数（numbers）。我报了三个正整数，就按原顺序使用。我没报数或请你代取时，你可以从 1 到 120 一次取三个整数，允许重复。有随机工具就用工具，否则选定三数并注明「AI 代取」。选定后原样使用，同一件事不看盘重抽。如果我只报了一部分，请问我是补齐三数，还是由你重新取一组。

2. 定时间（datetime）。我指定了时间，就用该时间和明确的时区。我说「现在」或没指定时间时，读取工具能确认的当前 UTC 时间，保留末尾的 Z。只有指定的当地时间缺时区，或工具无法确认当前时间时，才请我补充。固定示例仅在我明确说「试跑示例」时使用。

3. 调用接口。用 GET 打开 https://pblossom.art/api/v1/calculate，查询参数只传 type=meihua、numbers 和 datetime。numbers 是三个正整数，以英文逗号分隔，如 1,2,3。datetime 用带时区的完整时间，如 2026-10-25T06:30:00Z 或 2026-10-25T14:30:00+08:00。拼接网址时编码参数值，其中偏移里的 + 要写成 %2B，逗号可以写成 %2C。问事原文和备注留在聊天里。
试跑示例的完整地址是 https://pblossom.art/api/v1/calculate?type=meihua&numbers=1%2C2%2C3&datetime=2026-10-25T06%3A30%3A00Z

4. 回报结果。拿到 ok: true 后，先列出实际使用的三数、取数来源、起卦时间与时区，再照 JSON 列出四柱、本卦、动爻、变卦、体卦、用卦、互卦、体互和用互，附上本次请求链接。若我说明了问什么，再结合问事解读，互卦部分分别看体互、用互各自与体卦的关系。若返回 ok: false，就告诉我 error.message；若打不开链接或读不到 JSON，就给我你构造的链接，请我打开并贴回结果。
```

[排盘接口说明](compute.md#官网-http-api)包含四种排盘的参数和示例。[浏览器计算页说明](compute.md#浏览器计算页)适用于能运行 JavaScript 的客户端。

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
网页版是纯静态网页，不需要服务器端程序。一条命令下载并启动：

```bash
git clone https://github.com/WJSGZZ/PBlossom.git && cd PBlossom && python3 -m http.server 8000
```

然后打开 http://localhost:8000 。

目录说明：
- `mp/`：由小程序生成的页面逻辑、界面模板和样式，不要手改；小程序更新后运行 `node scripts/sync-miniprogram.mjs <小程序目录>` 重新生成。网页与小程序不同的几处用词和开关写在 `scripts/web-wording.mjs`，网页版本号也在这里。
- 访问统计用 [GoatCounter](https://www.goatcounter.com)（`app/stats.js`）：只报打开的是首页还是哪类分享链接、来源网站和屏幕宽度，不用 Cookie，不报问事等任何记录内容；站点代码为空时完全不加载。
- 网页引用的文件都带按内容算的版本号（`?v=…`），同步时自动更新；只改了 `app/` 里的文件时，提交前运行一次 `node scripts/stamp-assets.mjs`，否则浏览器可能继续用旧缓存。
- `app/`：网页专有的部分，包括微信接口的浏览器实现、电脑版侧边栏与两栏排版、液态玻璃效果。
- `assets/`、`vendor/`：字体、Logo 和 Vue 3（各自的许可见文末）。

## 名称与 Logo 设计

PBlossom 是 Plum Blossom（梅花）的简写，来源于“梅花易数”。

Logo 实际上是一个珊瑚橙
<a title="珊瑚橙 #DA7756"><img src="pictures/color-coral.svg" width="18" alt="#DA7756"/></a>
<code>#DA7756</code>
的“P”与灰褐色
<a title="灰褐色 #B1ADA1"><img src="pictures/color-taupe.svg" width="18" alt="#B1ADA1"/></a>
<code>#B1ADA1</code>
的“B”上下重叠在一起，代表着 Plum Blossom（梅花）。
<div align="center">
  <img src="./assets/logo.svg" width="500" alt="Logo"/>
</div>

## 温馨提示
PBlossom 做的是把古籍规则如实算出来；分数和应期是这些规则量化后的结果，不代表对现实的判断。AI 的解读更可能出错，**请勿过分相信**。本项目仅供传统文化学习与研究参考。

## 许可
代码以 [MIT 许可](LICENSE) 开放，可以自由使用、修改和分发，保留版权声明即可。

**PBlossom 这个名字和 Logo 不在许可范围内**：`assets/logo.svg` 及其衍生的图形、配色组合，未经同意不得用于其他项目、产品或宣传，也不得用来让人以为某个版本出自本项目。基于本项目修改发布的版本，请换用自己的名字和标志。

内嵌字体取自思源宋体（Noto Serif SC），按 [SIL Open Font License 1.1](assets/fonts/OFL.txt) 分发；Vue 3 为 MIT 许可；导出图上的二维码由 [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)（Kazuhiko Arase，MIT 许可，版权声明保留在文件开头）生成；网页开关使用原生 checkbox 与 CSS 动效。仓库中保留的 [Puppertino](https://github.com/codedgar/Puppertino) 参考代码按 [MIT 许可](vendor/puppertino/LICENSE) 分发，见 [组件说明](vendor/puppertino/README.md)。
