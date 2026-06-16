# Slide 6b · 天-空-地多源数据采集与治理架构

> 补 Slide 8 / 14 中"设备图标堆放"的不足，给出完整的数据流动链路。

## 关键信息
- 4 类数据源：天 / 空 / 地 / 业务
- 流批一体：实时（< 1 min）+ 准实时（10 min）+ 批（日/月）
- 数据治理：DataHub 元数据 · 数据授权 · 隐私计算

## 架构图（Mermaid）

```mermaid
flowchart LR
  subgraph SRC[数据源]
    direction TB
    S1[卫星<br/>Sentinel-2 / GF / Landsat]
    S2[无人机<br/>多光谱 / RGB / LiDAR]
    S3[田间 IoT<br/>墒情 EC 温度 光照]
    S4[微气象站]
    S5[水肥一体机]
    S6[农机 GPS]
    S7[业务系统<br/>种业 农资 加工 政务]
  end

  subgraph EDGE[边缘 / 接入]
    E1[遥感预处理<br/>定标 校正 配准]
    E2[LoRa NB-IoT 网关]
    E3[企业 ETL]
  end

  subgraph STREAM[流批管道]
    K[Kafka]
    F[Flink 流处理]
    A[Airflow + dbt 批处理]
  end

  subgraph DW[数据中台 · Kimball]
    ODS[ODS 原始]
    DWD[DWD 明细 · 维度对齐]
    DWS[DWS 周月聚合]
    ADS[ADS 应用主题]
  end

  subgraph GOV[治理]
    M[DataHub 元数据]
    AUTH[数据授权]
    P[隐私计算]
  end

  S1 --> E1
  S2 --> E1
  S3 --> E2
  S4 --> E2
  S5 --> E2
  S6 --> E2
  S7 --> E3

  E1 --> K
  E2 --> K
  E3 --> A

  K --> F --> ODS
  A --> ODS
  ODS --> DWD --> DWS --> ADS

  GOV -. 贯穿 .-> DW
  ADS --> APP[场景应用 / 模型训练 / RAG]
```
