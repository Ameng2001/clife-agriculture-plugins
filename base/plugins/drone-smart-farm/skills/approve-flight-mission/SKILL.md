---
name: approve-flight-mission
description: 大型/夜间/临空管控区审批
plugin: drone-smart-farm
pipeline: mission-plan
---

# approve-flight-mission

## 用途
大型/夜间/临空管控区审批

## 输入 / 输出 / 处理流程
TODO（build-skills 阶段补全）

## 状态
- workspace: `.drone-smart-farm/`

## HIL Approval Gate
本 skill 在执行前需人工审批，决策记录写入 .drone-smart-farm/decisions/。
