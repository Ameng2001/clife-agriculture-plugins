# Slide 5b · C-Life 数智农业大模型 · 总体技术架构

> 取代/补充原 Slide 5（理念三层）。一张图统领全部技术内容，后续所有图都挂在本图的某一层。

## 关键信息
- 6 层架构 + 4 项横切能力
- 自下而上：从设备到场景；从数据到智慧
- 量化亮点：12 plugin · 46 runtime agent · 27 子模型 · 6 知识子图

## 架构图（Mermaid）

```mermaid
flowchart TB
  subgraph L6[应用层 · 场景]
    A1[AI助农APP]
    A2[农事面板]
    A3[政务一张图]
    A4[一体机控制台]
  end

  subgraph L5[Agent · 工作流层]
    B1[数智农田 Agent群]
    B2[智慧种植 Agent群]
    B3[农事管理 Agent群]
    B4[产业治理 Agent群]
    BH[HIL审批门控]
  end

  subgraph L4[行业大模型层]
    C0[3 顶层大模型]
    C1[27 子模型]
  end

  subgraph L3[模型基座 + RAG]
    D1[基座 LLM<br/>DeepSeek/Qwen/GLM/混元]
    D2[知识图谱 6 子图]
    D3[向量库 + 重排]
  end

  subgraph L2[数据中台]
    E1[ODS 原始]
    E2[DWD 明细]
    E3[DWS 聚合]
    E4[ADS 应用]
    EM[元数据 + 数据授权]
  end

  subgraph L1[采集层 · 天空地业]
    F1[卫星 高分/Sentinel/GF]
    F2[无人机 多光谱/RGB/LiDAR]
    F3[IoT 墒情/EC/微气象]
    F4[业务系统 种业/农资/政务]
  end

  subgraph CrossCut[横切能力]
    X1[MLOps]
    X2[安全合规]
    X3[权限授权]
    X4[端边云协同]
  end

  L6 --> L5 --> L4 --> L3 --> L2 --> L1
  CrossCut -. 贯穿 .-> L6
  CrossCut -. 贯穿 .-> L1
```
