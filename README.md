<p align="center">
  <img src="./assets/logo.svg" width="84" alt="PBlossom"/>
</p>

<h1 align="center">PBlossom</h1>
<p align="center">查时令，排梅花、六壬和小六壬。分享一条链接，就能重现同一张盘。</p>
<p align="center">
  <a href="https://pblossom.art/"><strong>打开网页版</strong></a> ·
  <a href="https://pblossom.art/?s=1&amp;p=calendar">万年历</a> ·
  <a href="https://about.pblossom.art/">关于 PBlossom</a> ·
  <a href="compute.md#官网-http-api">API 文档</a>
</p>

[![梅花示例：水天需变水泽节，点击打开原盘](pictures/web/meihua-4.1.jpg)](https://pblossom.art/?pbc=PB1000G2085WTTY9C8D0C1GC083S1H6GV)

点击上图打开梅花原盘，或试试[六壬示例](https://pblossom.art/?pbc=PB1000G6085VV2DBC8D0G1YSF010M1GJ0021ASWKV)。在网页版 4.1 中，点右上角的「寻解」即可围绕原盘提问。

普通排盘在浏览器中完成。经你确认，寻解会将问题和相关资料发给 DeepSeek。[隐私说明](https://pblossom.art/privacy.html)

## 排盘 API

[查看上图的 JSON 结果](https://api.pblossom.art/v1/calculate?type=meihua&numbers=6,1,3&datetime=2026-12-11T15:55:31Z) · [接口文档](compute.md#官网-http-api) · [OpenAPI](https://pblossom.art/openapi.json)

程序可直接调用官网排盘接口。返回的 `webUrl` 打开原盘，`replayUrl` 按相同条件复算。离线计算可用 [PBEngine](https://github.com/PBlossom-Labs/pbengine)。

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
