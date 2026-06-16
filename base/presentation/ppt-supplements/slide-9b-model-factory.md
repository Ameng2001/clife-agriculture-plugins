# Slide 9b · 智慧种植大模型 · 模型工厂 (MLOps) 架构

> 把"模型清单"升级为"模型生产线"，立住"全栈式"称号。

## 关键信息
- 27 个子模型生命周期统一编排
- 训练 → 仓库 → 部署（云/边/端）→ 反馈 → 漂移监控

## 架构图（Mermaid）

```mermaid
flowchart LR
  subgraph DATA[训练数据]
    D1[公开数据集<br/>ChinaCropPheno / Sentinel]
    D2[本地农场数据]
    D3[农户上报]
    D4[案例回写]
  end

  subgraph FE[特征平台]
    FS[Feature Store]
    LBL[标注/质检]
  end

  subgraph TRAIN[训练编排]
    EXP[实验跟踪 MLflow / W&B]
    HPO[超参搜索]
    PIPE[训练流水线]
  end

  subgraph REG[模型仓]
    R1[27 子模型版本库]
    R2[A/B 灰度策略]
    R3[模型卡片 / 偏差报告]
  end

  subgraph DEPLOY[部署矩阵]
    C[云端集中推理<br/>Triton / ONNX]
    EDGE[边缘推理<br/>智算一体机 / 网关]
    UAV[端侧推理<br/>无人机]
  end

  subgraph FEEDBACK[反馈环]
    M1[实际产量 / 防治效果]
    M2[残差监控]
    M3[漂移预警]
    M4[触发重训]
  end

  DATA --> FE --> TRAIN --> REG --> DEPLOY
  DEPLOY --> APP[业务场景]
  APP --> FEEDBACK
  FEEDBACK -. 重训 .-> TRAIN
  FEEDBACK -. 案例回写 .-> DATA
```
