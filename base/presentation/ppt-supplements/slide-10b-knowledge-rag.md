# Slide 10b · 农业知识图谱 + RAG 检索增强架构

> 立住农业大模型的核心壁垒：知识图谱 + 三通道检索。

## 关键信息
- 6 大子图，已沉淀 30%，第一期 70%
- 三通道：Graph RAG / Vector RAG / Hybrid
- 可信化：来源可追溯 + 专家纠偏 + 持续回写

## 架构图（Mermaid）

```mermaid
flowchart TB
  subgraph SRC[知识来源]
    S1[国标 / 行标 / 法规]
    S2[教材 / 手册 / 文献]
    S3[历史案例 / 防治记录]
    S4[专家纠偏 HIL]
  end

  subgraph KG[知识图谱 · 6 子图]
    G1[土壤子图]
    G2[作物子图]
    G3[病虫害-农药子图]
    G4[气象-灾害子图]
    G5[遥感影像子图]
    G6[无人机作业子图]
  end

  subgraph VEC[向量索引]
    V1[文档分块]
    V2[Embedding pgvector / Milvus]
    V3[BGE-Reranker 重排]
  end

  subgraph RAG[三通道检索]
    R1[Graph RAG<br/>合规校验 / 方案选型]
    R2[Vector RAG<br/>开放问答]
    R3[Hybrid<br/>决策推荐]
  end

  subgraph CONS[消费方 skills]
    U1[pest-disease.validate-pesticide]
    U2[soil-care.generate-improvement-plan]
    U3[precision-fertigation.compute-*]
    U4[crop-growth.recommend-cultivation]
    U5[rural-governance.match-subsidy]
    U6[全 plugin · AI助农问答]
  end

  SRC --> KG
  SRC --> VEC
  KG --> R1
  KG --> R3
  VEC --> R2
  VEC --> R3
  R1 --> CONS
  R2 --> CONS
  R3 --> CONS
  CONS -. 用户/专家纠偏 .-> S4
```
