# Slide 15b · 端-边-云协同部署架构

> 补充 Slide 15 一体机产品形态，但聚焦"数据/模型/推理在哪运行"。

## 关键信息
- 端：无人机 / 水肥机 / 田间网关
- 边：智算一体机（本地）
- 云：训练中心 + 模型仓 + 政务对接
- 数据回流：实时回边、定期回云

## 架构图（Mermaid）

```mermaid
flowchart LR
  subgraph END[端 · 现场设备]
    P1[田间 IoT 网关]
    P2[水肥一体机]
    P3[无人机]
    P4[农机终端]
  end

  subgraph EDGE[边 · 智算一体机]
    B1[本地推理 子模型]
    B2[本地知识库]
    B3[实时控制策略]
    B4[Agent 工作台]
    B5[私有化部署]
  end

  subgraph CLOUD[云 · 平台]
    C1[模型训练中心]
    C2[模型仓 + 灰度]
    C3[行业知识图谱]
    C4[多租户管理]
    C5[政务/集团对接]
  end

  END <-->|实时双向| EDGE
  EDGE <-->|定期同步 + 安全网关| CLOUD
  CLOUD -.->|模型下发 + 知识更新| EDGE
  EDGE -.->|脱敏数据回流 + 案例回写| CLOUD
```
