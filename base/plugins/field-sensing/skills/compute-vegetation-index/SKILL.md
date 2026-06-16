---
name: compute-vegetation-index
description: 计算 NDVI/NDRE/EVI 等植被指数
plugin: field-sensing

---

# compute-vegetation-index

## 用途
计算 NDVI/NDRE/EVI 等植被指数

## 输入
- TODO（build-skills 阶段补全：必填字段、可选字段、来源 plugin/MCP）

## 处理流程
1. 校验输入与数据完整性闸（缺数据降级或返回错误）
2. 调用上游：外部 MCP（iot/rs/weather）
3. 核心计算/决策
4. 写状态到 `.field-sensing/` runtime workspace


## 输出
- TODO（build-skills 补全：返回结构、副作用、下游触发）

## 状态与记忆
- workspace: `.field-sensing/`
- 关键状态：TODO

## 错误与降级
- 数据不全 → 返回 partial 结果并标注缺失项
- 上游 MCP 不可用 → 使用最近一次缓存（带新鲜度提示）

## 测试场景（待补）
- 正常路径
- 边界（缺数据 / 异常量级）

