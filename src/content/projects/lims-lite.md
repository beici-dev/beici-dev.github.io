---
title: lims-lite
tagline: "本地样品台账：编号、状态与记录的轻量方案。"
repo: https://github.com/beici-dev/lims-lite
status: active
language: Python
topics: [lab, samples, ledger]
order: 9
tests: 7
---

## 它解决什么问题

实验室样品台账常常散在 Excel 和聊天记录里。lims-lite 是一个本地、轻量的样品台账：编号、状态与记录。

## 使用

见仓库 README；7 个测试覆盖记录与查询。

## 应用场景

- 个人或小组的样品编号与测试状态跟踪。
- 离线环境（没有实验室服务器）时先记账。
- 作为后续 LIMS 的数据源头。

## 边界

- 本地工具，不是多用户实验室 LIMS。
- 不含权限、审计日志或仪器接口。
