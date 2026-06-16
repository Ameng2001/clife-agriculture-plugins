# Skill Map: soil-care

> Role: core / 土壤健康与改良
> Traits: `stateful`, `hil-gated`, `kb-dependent`, `multi-pipeline`, `expert-scoped`
> Runtime expert: 土壤健康专家（agents/soil-expert.md）

## Pipelines
- **assess**：评估流（采样 → 检测 → 4 维评估 → 诊断）
- **improve**：改良流（方案 → HIL 审核 → 派单 → 监测 → 复测 → 归档）

## Skills（assess）

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| plan-sampling | 采样网格/深度规划 | M | farmland-asset |
| evaluate-health | 4 维评估（物理/化学/生物/时空） | L | kb, lab-data |
| diagnose-degradation | 退化/障碍诊断（盐渍/酸化/重金属/板结） | L | kb, evaluate-health |

## Skills（improve）

| Skill | 说明 | 复杂度 | 依赖 | HIL |
|-------|------|--------|------|-----|
| generate-improvement-plan | 4 类改良方案（物理/化学/生物/综合） | L | kb, diagnose | — |
| review-improvement-plan | 专家审核（成本/风险/合规） | S | — | ✅ |
| dispatch-improvement | 派单到 farm-ops | S | farm-ops | — |
| monitor-improvement | 改良过程监测 | M | field-sensing | — |
| assess-effect | 周期复测 + 改良评估指标 | M | evaluate-health | — |
| archive-case | SOP 沉淀 + 案例库回写 | S | kb | — |

## 数据流
field-sensing + 实验室检测 → assess → diagnose → [HIL] → improve plan → farm-ops 执行 → 复测 → kb 案例库

## Runtime Expert
土壤健康专家：在 `review-improvement-plan` 与 `diagnose-degradation` 中提供专业判断
