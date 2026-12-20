---
title: clay-xrd
tagline: "黏土 XRD 峰识别：从图谱到矿物相。"
repo: https://github.com/beici-dev/clay-xrd
status: active
language: Python
topics: [xrd, clay, mineralogy]
order: 7
tests: 14
---

## 它解决什么问题

黏土 XRD 图谱峰多、重叠严重，手工识别慢且依赖经验。clay-xrd 把峰识别做成可测试的步骤，输出候选矿物相与置信信息。

## 接口

| 函数 | 作用 |
| --- | --- |
| `d_spacing(two_theta)` | Bragg 定律（Cu Kα）：2θ → d 值 |
| `two_theta_from_d(d)` | 反向换算 |
| `find_peaks(x, y, min_prominence=0.02)` | 局部极大值 + prominence 过滤 |
| `identify(d_values, treatment)` | 按参考表匹配（air / glycol / heated） |
| `smectite_expansion(air_d, glycol_d)` | 乙二醇处理前后的峰移 |

合成图谱的峰回收写在测试里：给定 15 / 10 / 7.15 / 4.26 / 3.34 Å 的峰，`find_peaks` 能找回它们，`identify` 能给出 smectite、illite、kaolinite、quartz。14 个测试覆盖峰位、换算、膨胀判断与这条端到端路径。

## 应用场景

- 定向片、乙二醇饱和片、加热片的矿物相识别。
- 批量样品的初步筛选，再交给定量方法（如 Rietveld）。
- 与 coda-lite 联用，把矿物组成当作成分数据处理。

## 边界

- 峰识别不是定量；重叠峰与择优取向仍需专家判断。
- 需要合理的图谱预处理（背景、峰形）。
