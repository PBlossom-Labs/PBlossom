<p align="center">
  <a href="https://pblossom.art/"><img src="assets/logo.svg" width="82" alt="PBlossom"></a>
</p>

<p align="center"><strong>PBlossom</strong> <sup><a href="https://pblossom.art/versions.json">B4.1</a></sup></p>

<p align="center">在线查历法、排盘、解读。用一条链接，重现同一张盘。</p>

<p align="center">
  <a href="https://pblossom.art/"><strong>打开网页版</strong></a>　·　<a href="https://pblossom.art/?s=1&amp;p=calendar">万年历</a>　·　<a href="https://about.pblossom.art/">关于</a>　·　<a href="compute.md#官网-http-api">API</a>
</p>

<p align="center">
  <a href="https://pblossom.art/?pbc=PB1000G2085WTTY9C8D0C1GC083S1H6GV"><img src="pictures/web/meihua-card.png" width="338" alt="打开梅花原盘，水天需变水泽节"></a>　<a href="https://pblossom.art/?pbc=PB1000G6085VV2DBC8D0G1YSF010M1GJ0021ASWKV"><img src="pictures/web/liuren-card.png" width="338" alt="打开六壬原盘，申将临未"></a>
</p>

<p align="center"><sub>点击图片打开原盘 · 右上角的曲线由记录码（PBC）生成</sub></p>

## 从一张盘开始

打开[梅花示例](https://pblossom.art/?pbc=PB1000G2085WTTY9C8D0C1GC083S1H6GV)，对照本卦和变卦。报数 **6、1、3** 得「水天需」。从下往上数，第三爻由阳变阴，下卦从乾变为兑，上卦仍是坎，于是得到「水泽节」。

自己排盘时，在「今朝」选择方法。只想查日期，直接打开[时令](https://pblossom.art/?s=1&p=calendar)。

| 功能 | 如何开始 | 可以看到 |
| --- | --- | --- |
| 时令 | 选择日期和时间 | 农历、节气、四柱与藏干 |
| 梅花 | 依次输入三个正整数 | 本卦、互卦、变卦与动爻 |
| 六壬 | 指定起课时间，可校正真太阳时 | 天地盘、四课与三传 |
| 小六壬 | 按时间起课，或报三个数 | 起课步骤与落宫 |

## 解读与记录

**寻解**　打开梅花或六壬盘，点右上角的「寻解」。比如在上面的梅花盘里问「第三爻动，为什么只改变了下卦？」继续追问时沿用原盘。

普通排盘在浏览器中完成。使用寻解时，经你确认，问题和相关资料会发给 DeepSeek。解读仅供传统文化学习与研究参考。

**往昔**　排盘记录保存在当前浏览器。换设备前，可在「往昔」的「…」菜单里选择「导出全部记录」。

**分享**　「分享链接」让对方打开原盘，不带问事、标签和反馈。「复制 PBC」可能包含这些内容，发给别人前请先检查。

## 开发接入

[查看梅花示例的 JSON](https://api.pblossom.art/v1/calculate?type=meihua&numbers=6,1,3&datetime=2026-12-11T15:55:31Z)。返回的 `webUrl` 打开上面的原盘，`replayUrl` 用相同条件重新计算。

[排盘 API](compute.md#官网-http-api) · [OpenAPI](https://pblossom.art/openapi.json) · [离线计算 PBEngine](https://github.com/PBlossom-Labs/pbengine) · [记录码规范](https://github.com/PBlossom-Labs/pbcode)

<p align="center"><sub><a href="https://pblossom.art/privacy.html">隐私说明</a>　·　<a href="LICENSE">MIT</a>　·　<a href="NOTICES.md">品牌与许可</a></sub></p>
