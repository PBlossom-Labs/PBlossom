---
name: pblossom
description: 根据用户需要选择 PBlossom 排盘 API 或对应的解读 Skill，支持只排盘、排盘后解读和解读已有盘面。
---

# PBlossom 使用说明

先看用户要什么。只收到说明就等用户提问。指定的方法优先，未指定方法的新起卦默认梅花易数。用户说「六壬」指大六壬，「小六壬」单独处理。未支持的方法不自行替换。

## 取盘与解读

- 只说起卦、排盘、起课或查历法时，按 [API 使用说明](https://pblossom.art/llms.txt) 获取并列出结果，到此为止。无需读取解读 Skill。明确要求只排盘时，即使附了问事背景也不分析。
- 要求排盘并分析，或问了需要结合盘面回答的具体问题时，先按上述 API 说明取盘，再选读下方对应的一份 Skill。只起一次。
- 提供了盘面并要求分析时，直接使用已有数据。只有复算链接时读取 replayUrl。核对字段可查 API 说明，不要另起一盘。资料不足就询问缺失项。

## 按需选读

- [梅花易数](https://pblossom.art/skills/meihua/SKILL.md)　体用、动爻、互卦和变卦。
- [大六壬](https://pblossom.art/skills/liuren/SKILL.md)　四课、三传与课体。
- [小六壬](https://pblossom.art/skills/xiaoliuren/SKILL.md)　三步与落宫。
- [万年历](https://pblossom.art/skills/calendar/SKILL.md)　仅在用户需要解释历法字段时阅读。

问事留在对话中。无法取得结果时说明原因，不编造盘面。区分计算结果和解读，只在用户要求合参时使用多种方法。
