<p align="center">
  <a href="https://about.pblossom.art/"><img src="pictures/wordmark.svg" width="288" alt="PBlossom"></a>
</p>

<p align="center">查时令，排梅花、六壬和小六壬。</p>

<p align="center">
  <a href="https://pblossom.art/"><strong>打开网页版</strong></a>　·　<a href="https://pblossom.art/?s=1&amp;p=calendar">万年历</a>　·　<a href="https://about.pblossom.art/">关于</a>　·　<a href="compute.md#官网-http-api">API</a>
</p>

<p align="center">
  <a href="https://pblossom.art/?pbc=PB1000G2085WTTY9C8D0C1GC083S1H6GV"><img src="pictures/web/meihua-card.png" width="338" alt="打开梅花原盘，水天需变水泽节"></a>　<a href="https://pblossom.art/?pbc=PB1000G6085VV2DBC8D0G1YSF010M1GJ0021ASWKV"><img src="pictures/web/liuren-card.png" width="338" alt="打开六壬原盘，申将临未"></a>
</p>

<p align="center"><sub>点图打开原盘。每张盘的曲线都来自它的记录码（PBC）。</sub></p>

**[网页版 4.1](pictures/web/meihua-4.1.jpg)**　点梅花或六壬盘右上角的「寻解」，就能围绕原盘追问。普通排盘在浏览器中完成。经你确认，寻解会将问题和相关资料发给 DeepSeek。[隐私说明](https://pblossom.art/privacy.html)

**开发接入**　[梅花示例 JSON](https://api.pblossom.art/v1/calculate?type=meihua&numbers=6,1,3&datetime=2026-12-11T15:55:31Z) · [排盘 API](compute.md#官网-http-api) · [OpenAPI](https://pblossom.art/openapi.json) · [离线引擎 PBEngine](https://github.com/PBlossom-Labs/pbengine)

<details>
<summary>源码与许可</summary>

<a href="versions.json"><img src="https://img.shields.io/badge/Version-3.6-555?style=flat-square" alt="Version 3.6"/></a>

本仓库提供 [PBlossom 3.6](versions.json) 网页源码。官网的「寻解」服务独立运行。

代码采用 [MIT 许可](LICENSE)。分发时请保留版权声明和许可声明。

**名称与标志另有使用限制。** MIT 许可不涵盖 PBlossom 名称、`assets/logo.svg` 及其衍生图形与配色组合。未经同意，请勿将这些元素用于其他项目、产品或宣传，也请勿暗示衍生版本由本项目发布。发布修改版时，请使用自己的名称和标志。

- 字体取自思源宋体（Noto Serif SC），按 [SIL Open Font License 1.1](assets/fonts/OFL.txt) 分发。
- Vue 3 和 Kazuhiko Arase 的 [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 采用 MIT 许可。二维码库的版权声明保留在文件开头。
- 网页开关使用原生 checkbox 和 CSS。仓库保留的 [Puppertino 参考代码](vendor/puppertino/README.md) 采用 [MIT 许可](vendor/puppertino/LICENSE)。

</details>
