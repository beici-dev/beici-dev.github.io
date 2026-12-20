---
title: sedmix
tagline: "沉积物来源混合反演。"
repo: https://github.com/beici-dev/sedmix
status: active
language: Python
topics: [sedimentology, mixing, source]
order: 8
tests: 15
---

## 它解决什么问题

沉积物是多个来源端元的混合。sedmix 做来源混合反演：给定端元与样品组成，估计各来源的贡献，并保留约束。

## 使用

见仓库 README；15 个测试覆盖混合与约束情况。

## 应用场景

- 物源分析：河流、风尘、海洋沉积物的端元贡献。
- 示踪矿物或元素组合的来源。
- 校验端元选择对结果的影响。

## 边界

- 结果依赖端元是否合理；端元错了，反演只是数学上好看。
- 不是年代学，也不直接给搬运路径。
