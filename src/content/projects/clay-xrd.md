---
title: clay-xrd
tagline: "黏土 XRD 峰识别：从图谱到矿物相。"
repo: https://github.com/beici-dev/clay-xrd
status: active
language: Python
topics: [xrd, clay, mineralogy]
order: 7
tests: 13
---

## 它解决什么问题

黏土 XRD 图谱峰多、重叠严重，手工识别慢且依赖经验。clay-xrd 把峰识别做成可测试的步骤，输出候选矿物相与置信信息。

## 使用

见仓库 README；13 个测试覆盖峰识别与边界情况。

## 应用场景

- 定向片、乙二醇饱和片、加热片的矿物相识别。
- 批量样品的初步筛选，再交给定量方法（如 Rietveld）。
- 与 coda-lite 联用，把矿物组成当作成分数据处理。

## 边界

- 峰识别不是定量；重叠峰与择优取向仍需专家判断。
- 需要合理的图谱预处理（背景、峰形）。
