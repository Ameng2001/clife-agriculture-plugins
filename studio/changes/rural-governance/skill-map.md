# Skill Map: rural-governance

> Role: add-on / 三农统一治理
> Traits: `stateful`, `hil-gated`（补贴/政务公开审批）, `expert-scoped`
> Runtime expert: 产业治理专家

## Skills

| Skill | 说明 | 复杂度 | 依赖 | HIL |
|-------|------|--------|------|-----|
| build-farmer-profile | 农户/新农人档案（人维度） | M | — | — |
| manage-village-asset | 村集体资产/土地集中管理（村维度） | M | farmland-asset | — |
| match-subsidy | 补贴/培训精准匹配 | M | farmer-profile | ✅ |
| publish-affairs | 村政务公开 | S | — | ✅ |
| generate-governance-report | 督查/巡检/治理报表 | M | farmland-asset, supply-chain | — |
| support-policy-decision | 政府决策支持（产业振兴/项目立项） | L | 全部 core plugin | — |

## Pipelines
single

## 数据流
- 人产地村政 五维数据 → 决策支持 / 报表 / 公开
- 上游聚合：farmland-asset（地）+ supply-chain（产）+ farmer-profile（人）+ village-asset（村）+ 政务（政）
