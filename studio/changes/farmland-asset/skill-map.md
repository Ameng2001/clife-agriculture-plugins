# Skill Map: farmland-asset

> Role: core / 农田资产与土地管理
> Traits: `stateful`, `hil-gated`（流转/整治审批）

## Skills

| Skill | 说明 | 复杂度 | 依赖 | HIL |
|-------|------|--------|------|-----|
| register-parcel | 地块建档（坐标/权属/土质等级） | M | — | — |
| manage-land-transfer | 土地流转合同管理 | M | — | ✅ |
| detect-abandoned | 撂荒识别（遥感 + 历史耕作） | L | field-sensing | — |
| assign-field-warden | 田长任务派发 + 巡查记录 | S | — | — |
| plan-renovation | 农田综合整治方案 | L | field-sensing | ✅ |
| generate-asset-map | 资产地图/统计/田长地图 | M | register-parcel | — |

## Pipelines
single

## 决策点
- 撂荒识别阈值（连续 N 季无作业）
- 整治方案审批（HIL）
