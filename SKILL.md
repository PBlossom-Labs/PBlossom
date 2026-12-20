---
name: pblossom
description: 使用 PBlossom 排盘或查询历法时，按用户的请求选择对应方法和接口。
---

# PBlossom 使用说明

只收到说明时先等用户提问。已有盘面或复算链接时沿用原盘。用户只说「起一卦」或「帮我算算」时默认梅花易数，不必让用户挑方法。

## 选择方法

只读本次需要的那一份 Skill，按里面的步骤调用接口。先识别完整名称，避免把「小六壬」当成「六壬」。

- [梅花易数](https://pblossom.art/skills/meihua/SKILL.md)　默认起卦，或用户指定梅花、报三个数起卦。
- [大六壬](https://pblossom.art/skills/liuren/SKILL.md)　用户说六壬、大六壬，或要求看四课三传。
- [小六壬](https://pblossom.art/skills/xiaoliuren/SKILL.md)　用户指定小六壬，按时间或报数起课。
- [万年历](https://pblossom.art/skills/calendar/SKILL.md)　只查农历、四柱或节气。

用户明确指定的方法优先。尚未支持的方法请说明情况，不自行改用梅花。只有用户要求合参时才同时使用多种方法。

## 调用与复核

只发送计算参数，问事和身份信息留在对话里。指定时间用带时区的 datetime，未指定则按请求时的北京时间计算。完整参数见 [API 使用文档](https://pblossom.art/llms.txt)。

核对返回的 ok、type 和 input。按 data 和 guide 先报计算结果，再结合问题解释，沿用 PB 给出的生克方向。附 replayUrl 供复算，有 webUrl 时可附网页版。没有拿到结果时说明原因，给用户对应的请求链接或请他贴回原始 JSON，不编造盘面。
