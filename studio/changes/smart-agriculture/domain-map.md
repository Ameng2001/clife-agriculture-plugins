# Domain Map: smart-agriculture

> Date: 2026-04-27
> Iteration: 1

## Analysis Mode
Fast mode（跳过 domain-canvas / behavior-matrix / opportunity-brief；可按需独立运行）

## Artifacts
- Event Storm: `event-storm.md`
- Personas: `personas/`
- Journeys: `journeys/`
- Processes: `processes/`

> 如需补全：`/studio-insight:domain-canvas`、`/studio-insight:behavior-matrix`、`/studio-insight:opportunity-brief`。

## 事件聚类 → 业务领域

| 领域 | 包含事件 | 主要 Persona |
|------|---------|------------|
| 知识基座 | 跨流程的标准/图谱/字典 | 全部 |
| 感知与监测 | E3.6, E3.7, E4.1, E4.2 | agritech / grower |
| 农田资产 | E1.1-E1.5 | admin |
| 土壤治理 | E2.1-E2.6 | admin / agritech |
| 精准水肥 | E3.1-E3.5 | grower / agritech |
| 作物生长 | E3.2, E4.6 + 产量/收获 | grower |
| 植保防控 | E4.1-E4.5 | agritech / grower |
| 农事运营 | 派工/SOP 跨流程 | agritech |
| 全产业链 | E5.1-E5.6 | grower / 涉农企业 |
| 三农治理 | E5.7-E5.9 + admin journey | admin |

## Plugin Candidates

| Plugin | Domain | Role | Action | Description | Dependencies | Priority |
|--------|--------|------|--------|-------------|--------------|----------|
| agri-knowledge-base | 知识基座 | core | create | 农业领域知识图谱与标准库（土壤/作物/病虫害/农药/气象） | — | 1 |
| field-sensing | 感知与监测 | core | create | 天空地多源数据汇聚 + 长势/微气象/灾害预警 | agri-knowledge-base | 1 |
| farmland-asset | 农田资产 | core | create | 地块建档/田长/流转/撂荒识别/整治派单 | field-sensing | 2 |
| soil-care | 土壤治理 | core | create | 土壤健康评估（4 性质）+ 改良闭环（4 类改良）+ 复测 | agri-knowledge-base, field-sensing | 1 |
| precision-fertigation | 精准水肥 | core | create | 需水需肥模型 + 水肥一体指令下发 + 效果回写 | agri-knowledge-base, field-sensing | 1 |
| crop-growth | 作物生长 | core | create | 生育期判定 + 长势/产量预测 + 收获成熟度 | agri-knowledge-base, field-sensing | 2 |
| pest-disease | 植保防控 | core | create | 病虫草害识别 + 预警 + 用药决策 + 合规校验 | agri-knowledge-base, field-sensing | 1 |
| farm-ops | 农事运营 | add-on | create | 农事派工 / 农机调度 / SOP 合规 / 作业回执 | crop-growth, pest-disease, soil-care | 2 |
| supply-chain | 全产业链 | add-on | create | 育-种-管-收-加-储-销-服 + 溯源 + 价格指数 | farm-ops, agri-knowledge-base | 3 |
| rural-governance | 三农治理 | add-on | create | 人产地村政统一 + 补贴匹配 + 政务报表/督查 | farmland-asset, supply-chain | 3 |
| remote-sensing | 遥感专项 | core | create | 多源影像深度反演（作物分类/长势/胁迫/退化/变更）+ 专题图 | field-sensing, agri-knowledge-base | 1 |
| drone-smart-farm | 无人机智能农场 | core | create | 任务规划/飞防/飞播/测绘/机群协同 + 与地面农机协同 | remote-sensing, farm-ops, pest-disease | 2 |

## Multi-Pipeline 标记

| Plugin | Pipelines |
|--------|-----------|
| soil-care | assess（评估）/ improve（改良） |
| pest-disease | warn（预警）/ control（防控） |
| supply-chain | seed（育种）/ store-sell（仓储销售）/ trace（溯源） |
| drone-smart-farm | mission-plan / execute / post-mission |
| 其他 | single |

## Generic Capabilities (no custom plugin needed)
- 用户身份与权限 → 标准 OAuth / 政务统一身份
- 对象存储（图像/遥感）→ 通用对象存储 MCP
- 消息推送 → 通用 SMS / IM MCP
- 报表导出（DOCX/PDF）→ studio-docs:export

## Collection Structure
- **Pattern**: core (7) + add-on (3)
- **Rationale**：10 个插件围绕"数智农业"统一上下文，共享知识库与感知底座；core 为三大模型（数智农田/智慧种植/农事管理）的能力载体，add-on 承接产业链与治理场景。

## 优先级建议（基于 hotspot）
- **P1（先做）**：agri-knowledge-base、field-sensing、soil-care、precision-fertigation、pest-disease
- **P2**：farmland-asset、crop-growth、farm-ops
- **P3**：supply-chain、rural-governance
