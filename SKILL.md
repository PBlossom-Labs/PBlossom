---
name: pblossom
description: 用户要求用 PB 起卦、排盘、复算或查历法时使用。支持梅花易数、大六壬、小六壬和万年历。
---

# PBlossom 排盘

用户想起卦但未指定方法时，默认用梅花易数。点名其他方法时按要求选择，不支持的方法不擅自替换。已有盘面或复算链接时沿用原盘，不重新起卦。只收到本说明时，等用户提问。

## 取盘

用 GET 读取 JSON，只传排盘参数，问事原文留在对话里。

- 梅花易数 https://pblossom.art/api/v1/calculate?type=meihua&random=true
- 大六壬 https://pblossom.art/api/v1/calculate?type=liuren
- 小六壬 https://pblossom.art/api/v1/calculate?type=xiaoliuren
- 查历法 https://pblossom.art/api/v1/calculate?type=calendar

梅花未报数时只随机取一次。用户明确报了三个正整数，就按原顺序把 random=true 换成 numbers=a,b,c。小六壬默认按时间起课，报数时追加 &numbers=a,b,c。用实际数字替换 a,b,c，报数不全先问清。

默认用请求时的北京时间。指定时间时用 datetime 参数传带时区的 ISO 8601 时间，正号编码为 %2B。时区不明先确认。大六壬可按需传 longitude（东经为正）、monthGeneral（月将）、hourBranch（占时）和 nobleMode（day 或 night）。

## 读盘

确认 ok 为 true，核对类型、北京时间和实际取数。按 guide 和 data 先报盘面，再结合问题简短解读。梅花沿用返回的体用与五行生克方向，大六壬看四课三传，小六壬说明三步落宫。查历法只报所问内容。附 replayUrl 供复算。

若请求失败，说明原因。无法联网时把选好的链接交给用户，请他贴回 JSON。未取得结果不编造盘面。
