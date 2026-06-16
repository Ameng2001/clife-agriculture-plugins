# Skill Map: precision-fertigation

> Role: core / 精准水肥
> Traits: `stateful`, `hil-gated`（异常量级）, `kb-dependent`, `expert-scoped`
> Runtime expert: 农艺专家（agents/agronomy-expert.md）

## Skills

| Skill | 说明 | 复杂度 | 依赖 | HIL |
|-------|------|--------|------|-----|
| compute-water-demand | ETc + 苗情/土壤墒情修正 | L | kb, sensing, crop-growth | — |
| compute-nutrient-demand | 养分需求曲线（按生育期） | L | kb, crop-growth | — |
| generate-fertigation-plan | 灌溉施肥方案（量/时/比/方式） | M | water/nutrient demand | — |
| approve-fertigation | 异常量级或新地块审批 | S | — | ✅ |
| dispatch-fertigation | 指令下发到水肥一体机 | M | MCP: irrigation-controller | — |
| collect-execution-receipt | 流量/EC/压力回执 | S | MCP | — |
| monitor-effect | 24-72h 后墒情/长势对比 | M | sensing | — |
| learn-from-feedback | 模型回写 → 优化作物耗水曲线 | L | kb | — |

## Pipelines
single

## 决策点
- 数据完整性闸（缺数据 → 降级为推荐）
- 异常审批（HIL）
- 效果归因 → 模型迭代
