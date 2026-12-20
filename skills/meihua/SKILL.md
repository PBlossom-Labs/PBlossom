---
name: meihua
description: 使用 PBlossom 梅花易数起卦，结合本卦、互卦和变卦分析体用生克。未指定方法的起卦默认使用此法。
---

# 梅花易数

有原盘或 replayUrl 就沿用。新起卦时，先判断用户是否明确报数，再发一次 GET 请求。

https://pblossom.art/api/v1/calculate?type=meihua&random=true

- 未报数时使用上面的随机链接，只取一次。报数时将 random=true 替换为 numbers=a,b,c，按原顺序填三个正整数。报数不完整先确认，不拿日期、金额凑数。
- 默认当前北京时间。指定时间时追加 datetime，使用带时区的 ISO 8601 时间，正号写成 %2B。问事留在对话中。

核对 ok、type、input.calculation 和 input.numbers，说明实际时间与取数来源。失败时说明错误，无法访问时请用户贴回 JSON。

先列四柱、本卦、动爻、互卦和变卦。以本卦的体卦为参照，按 data.体用关系 和 data.五行关系 说明用卦、体互、用互与变用各自的作用。保留谁生谁、谁克谁的方向。

解读时先回应用户的问题，再解释哪些盘面信息支持这个判断、哪些因素可能改变它。不要把取象写成必然发生的事实。附 replayUrl，复核时不重抽。
