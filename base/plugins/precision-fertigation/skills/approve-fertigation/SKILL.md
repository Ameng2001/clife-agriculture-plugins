---
name: approve-fertigation
description: 异常量级审批
plugin: precision-fertigation

---

# approve-fertigation

## 用途
异常量级审批

## 输入
- TODO（build-skills 阶段补全：必填字段、可选字段、来源 plugin/MCP）

## 处理流程
1. 校验输入与数据完整性闸（缺数据降级或返回错误）
2. 调用上游：agri-knowledge-base / field-sensing 等依赖 plugin
3. 核心计算/决策
4. 写状态到 `.precision-fertigation/` runtime workspace
5. **HIL 审批门控**：等待人工确认后才执行

## 输出
- TODO（build-skills 补全：返回结构、副作用、下游触发）

## 状态与记忆
- workspace: `.precision-fertigation/`
- 关键状态：TODO

## 错误与降级
- 数据不全 → 返回 partial 结果并标注缺失项
- 上游 MCP 不可用 → 使用最近一次缓存（带新鲜度提示）

## HIL Approval Gate

本 skill 涉及人工审批门控。在执行核心动作前必须：
1. 渲染待审项要点（量级/风险/合规要素）
2. 等待人工 approve / reject
3. 决策记录回写到 `.precision-fertigation/decisions/{date}.json`\n
## 测试场景（待补）
- 正常路径
- 边界（缺数据 / 异常量级）
- HIL 审批拒绝路径
