# Skill Map: supply-chain

> Role: add-on / 全产业链
> Traits: `stateful`, `kb-dependent`, `multi-pipeline`

## Pipelines
- **seed**：育种数据 + 农资采购
- **store-sell**：仓储 / 冷链 / 价格 / 销售
- **trace**：溯源 / 质量分级

## Skills（seed）

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| manage-seed-data | 育种数据采集与管理 | M | — |
| generate-procurement | 农资采购订单（基于水肥/植保需求） | M | precision-fertigation, pest-disease |

## Skills（store-sell）

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| record-storage | 收获产量入库 | S | crop-growth |
| monitor-cold-chain | 冷链/仓储环境监控 | M | MCP: cold-chain |
| publish-price-index | 价格指数发布 | M | MCP: market-data |
| match-sales | 销售渠道匹配（电商/餐饮/商业） | M | — |

## Skills（trace）

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| generate-trace-code | 溯源码生成（绑定地块+作业+检测） | M | farm-ops, soil-care, pest-disease |
| query-traceability | 全链路溯源查询 | M | — |
| assess-quality-grade | 农产品质量分级 | M | kb |
