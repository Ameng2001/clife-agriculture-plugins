# Skill Map: pest-disease

> Role: core / 病虫草害
> Traits: `stateful`, `hil-gated`（用药合规）, `kb-dependent`, `multi-pipeline`, `expert-scoped`
> Runtime expert: 植保专家

## Pipelines
- **warn**：监测 → 识别 → 严重度评估 → 阈值判定
- **control**：防治决策 → 合规校验 → 派单 → 效果评估 → 抗药性档案

## Skills（warn）

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| diagnose-from-image | 图像识别（病害/虫害/杂草） | L | kb |
| forecast-outbreak | 预测模型（气象+寄主+虫源） | L | kb, sensing |
| evaluate-severity | 严重度 + 影响范围分析 | M | sensing |

## Skills（control）

| Skill | 说明 | 复杂度 | 依赖 | HIL |
|-------|------|--------|------|-----|
| generate-control-plan | 防治决策（农业/物理/生物/化学） | M | kb | — |
| validate-pesticide | 合规校验（残留/安全间隔/禁用） | M | kb | ✅ |
| dispatch-spray | 飞防/地面/人工派单 | S | farm-ops | — |
| evaluate-effect | 3-7 天后遥感 + 抽样复查 | M | sensing | — |
| update-resistance | 抗药性数据库回写 | S | kb | — |

## 决策点
- 阈值判定（按作物 + 生育期 + 区域）
- 合规校验（HIL）
- 复发/抗药性升级
