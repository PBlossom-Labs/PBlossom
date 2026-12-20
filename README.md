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

[在线排盘](https://pblossom.art/) · [用 AI 排盘](#ai-与-agent-调用) · [界面预览](#界面展示) · [开发指南](#本地运行与开发) · [许可](#许可)

## 开始使用

打开[网页版](https://pblossom.art/)，在「今朝」选择起卦方式。默认使用当前时间，也可以在高级设置里指定日期和时间。手机浏览器支持添加到主屏幕。

| 方式 | 输入 | 结果 |
| --- | --- | --- |
| 梅花易数 | 三个正整数 | 本卦、互卦、变卦、动爻与体用 |
| 大六壬（Beta） | 起课时间，可选真太阳时校正 | 天地盘、四课、三传与课体 |
| 小六壬 | 时间或三个正整数 | 起课步骤与落宫 |
| 万年历 | 在「时令」选择日期和时间 | 四柱、藏干、节气与月历 |

## AI 与 Agent 调用

把下面这句话发给能访问外部链接、读取 JSON 的 AI。

### 梅花排盘提示词

```text
请先读 https://pblossom.art/llms.txt ，用梅花易数随机取数起卦。
```

也可以直接报三个数，或改成「按现在的时间起一课大六壬」。问事内容留在对话里，接口只接收排盘参数。

[AI 调用说明](https://pblossom.art/llms.txt) · [接口参数与示例](compute.md#官网-http-api) · [OpenAPI](https://pblossom.art/openapi.json) · [浏览器计算](compute.md#浏览器计算页)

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
