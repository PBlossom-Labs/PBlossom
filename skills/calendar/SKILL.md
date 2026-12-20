---
name: calendar
description: 使用 PBlossom 查询北京时间对应的农历、四柱和前后节气。
---

# 万年历

用 GET 读取以下地址。默认查当前时刻，指定时间时追加 datetime，采用带时区的 ISO 8601 格式，正号写成 %2B。只给日期且需要时柱时请先确认时刻。不传报数、经度或问事原文。

https://pblossom.art/api/v1/calculate?type=calendar

核对 ok、type 和 input.calculation。失败时说明错误，无法访问时请用户贴回 JSON。按用户需要报告 data 中的农历、四柱或前后节气，标明北京时间。不要额外起卦或推断吉凶。附 replayUrl 供复核。
