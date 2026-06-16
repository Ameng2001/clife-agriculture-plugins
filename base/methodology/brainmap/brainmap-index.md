# clife 数智农业行业大模型 · Brainmap 总览

> Date: 2026-04-27
> Domain: smart-agriculture
> Platform: clife 数智农业行业大模型

## 一句话定位
以"数智农田 / 智慧种植 / 农事管理"三大模型为核心，串联"育-种-管-收-加-储-销-服"全产业链与"人-产-地-村-政"三农统一，落地为 10 个相互协同的 plugin。

## Mindmap

```mermaid
mindmap
  root((clife 数智农业))
    知识基座
      agri-knowledge-base
        土壤标准库
        作物图谱
        病虫害图谱
        农药/气象库
    感知与数据
      field-sensing
        IoT 传感器
        遥感影像
        微气象站
        灾害预警
    土地治理
      farmland-asset
        地块/田长/流转/撂荒
      soil-care
        4 维评估
        4 类改良闭环
    精准种植
      precision-fertigation
        需水需肥模型
        水肥一体指令
      crop-growth
        生育期/产量/收获
      pest-disease
        识别/预警/合规用药
    产业与治理
      farm-ops
        派工/SOP/回执
      supply-chain
        育种/储销/溯源
      rural-governance
        人产地村政
```

## 6 大模块（按 brainmap-module-N.md 展开）

| # | 模块 | 包含 plugin | 对应 clife 大模型 |
|---|------|------------|------------------|
| 1 | 知识与感知基座 | agri-knowledge-base, field-sensing | 数智农田 / 智慧种植底座 |
| 2 | 土地治理 | farmland-asset, soil-care | 数智农田大模型 |
| 3 | 精准种植 | precision-fertigation, crop-growth, pest-disease | 智慧种植大模型 |
| 4 | 农事运营 | farm-ops | 农事管理大模型 |
| 5 | 产业与三农治理 | supply-chain, rural-governance | 生态平台 / 振兴五维 |
| 6 | 遥感专项 + 无人机智能农场 | remote-sensing, drone-smart-farm | 天-空-地立体感知 |

## 详细文档
- `brainmap-module-1-foundation.md`
- `brainmap-module-2-land.md`
- `brainmap-module-3-planting.md`
- `brainmap-module-4-operations.md`
- `brainmap-module-5-industry.md`
- `agent-plugin-mapping.md`
- `data-warehouse-design.md`、`data-collection-design.md`
- `knowledge-graph-design.md`、`ml-models-design.md`、`rag-system-design.md`
- `project-plan.md`
- `迎检话术-clife数智农业.md`
