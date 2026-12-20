---
name: liuren
description: 用户指定六壬、大六壬或四课三传时，用 PBlossom 起课与读课。小六壬另有专用说明。
---

# 大六壬

有原盘或 replayUrl 就沿用。新起课时用 GET 读取以下地址，问事留在对话中。

https://pblossom.art/api/v1/calculate?type=liuren

默认取当前北京时间。指定时间用带时区的 ISO 8601 参数 datetime，正号写成 %2B。仅在用户需要时追加以下参数，不传报数或随机参数。

- longitude 为十进制经度，东经为正，启用真太阳时校正。
- monthGeneral 指定月将，hourBranch 指定占时，各填一个地支。
- nobleMode 为 day 或 night，分别指定昼贵或夜贵。

核对 ok、type、input.calculation 和手动选项。失败时说明错误，无法访问时请用户贴回 JSON。

先列四柱、月将、占时、贵人、旬和空亡。仅在返回了真太阳时时说明校正。天地盘和天将均按地盘地支查找。四课按原顺序读，三传从初传到末传依次说明干支、六亲、天将与空亡。

结合所问指出重点落在哪一课或哪一传，再说明三传与课体如何支持或限制判断。盘面与推断分开写，附 replayUrl。
