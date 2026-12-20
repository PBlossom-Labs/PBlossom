---
name: xiaoliuren
description: 用户明确选择小六壬时，用 PBlossom 按时间或三个报数起课，解释三步和落宫。
---

# 小六壬

有原盘或 replayUrl 就沿用。新起课时用 GET 读取以下地址，问事留在对话中。

https://pblossom.art/api/v1/calculate?type=xiaoliuren

默认按当前北京时间起课，省略 numbers。指定时间用带时区的 ISO 8601 参数 datetime，正号写成 %2B。明确报数时追加 &numbers=a,b,c，按原顺序填写三个正整数，缺数先问清。不要传 random。

核对 ok、type、input.calculation 和 data.起法。失败时说明错误，无法访问时请用户贴回 JSON。

按 data.三步 的原顺序列出每步的 label 和 palace，说明最后落到哪一宫。按时起课用农历月、日、时，报数起课用实际三数。结合 data.落宫 与用户问题解释，说明传统取象的局限，不套用大六壬的四课三传。附 replayUrl。
