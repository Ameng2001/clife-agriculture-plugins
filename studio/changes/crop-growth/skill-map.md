# Skill Map: crop-growth

> Role: core / 作物生长周期
> Traits: `stateful`, `kb-dependent`, `expert-scoped`
> Runtime expert: 农艺专家

## Skills

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| recommend-cultivation | 种植方案推荐（品种/茬口/行距） | M | kb, soil-care |
| detect-phenology | 生育期阶段判定 | M | sensing, kb |
| monitor-vigor | 长势监测（NDVI + 苗情） | M | field-sensing |
| forecast-yield | 产量预测模型 | L | sensing, kb |
| judge-harvest | 收获成熟度判定 | M | sensing, kb |
| log-field-op | 农事操作记录 | S | farm-ops |

## Pipelines
single

## 数据流
sensing + kb → detect-phenology → monitor-vigor → forecast-yield → judge-harvest → 触发收获派单
