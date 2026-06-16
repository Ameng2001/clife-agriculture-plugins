# 数据仓库设计（Kimball 维度建模）

> 平台：clife 数智农业行业大模型
> 建模方法：Kimball 总线架构 + 一致性维度

## 总线矩阵

| 业务过程 / 维度 | DimParcel(地块) | DimCrop(作物) | DimVariety(品种) | DimDate | DimFarmer | DimVillage | DimPesticide | DimFertilizer | DimMachine | DimWeather |
|------|---|---|---|---|---|---|---|---|---|---|
| FactSoilSample | ✅ | ⚪ | — | ✅ | — | ✅ | — | — | — | — |
| FactSoilImprovement | ✅ | — | — | ✅ | ✅ | — | — | ✅ | ✅ | — |
| FactFertigation | ✅ | ✅ | ✅ | ✅ | ✅ | — | — | ✅ | ✅ | ✅ |
| FactPestEvent | ✅ | ✅ | — | ✅ | — | — | ✅ | — | — | ✅ |
| FactSpray | ✅ | ✅ | — | ✅ | ✅ | — | ✅ | — | ✅ | ✅ |
| FactHarvest | ✅ | ✅ | ✅ | ✅ | ✅ | — | — | — | ✅ | — |
| FactStorage | — | ✅ | ✅ | ✅ | ✅ | ✅ | — | — | — | — |
| FactFarmTask | ✅ | ⚪ | — | ✅ | ✅ | — | — | — | ✅ | — |
| FactAbandonment | ✅ | — | — | ✅ | — | ✅ | — | — | — | — |
| FactSubsidy | ⚪ | — | — | ✅ | ✅ | ✅ | — | — | — | — |

## 核心维度

### DimParcel（地块）
- parcel_id (PK), 名称, 几何（PostGIS）, 面积, 权属, 土质等级, 高标准农田标识, 种植户 FK, 村集体 FK, 流转状态, 撂荒标识, scd_type=2

### DimCrop / DimVariety
- 作物类型（粮/经济/饲料/绿肥）, 品种, 默认生育期表, 默认需水曲线 ID, 默认需肥曲线 ID

### DimFarmer / DimVillage
- 人/村画像，含三农五维标签

### DimPesticide / DimFertilizer
- 登记号, 有效成分, 安全间隔, 最大残留, 禁用作物清单, 抗药性级别

## 核心事实表

### FactFertigation（水肥执行）
粒度：一次灌溉/施肥指令
度量：水量(m³)、肥料量(kg)、N/P/K(kg)、电导率(mS/cm)、压力(kPa)、计划 vs 实际差

### FactSoilSample（土壤检测）
粒度：一次采样
度量：pH、有机质、全氮全磷全钾、CEC、盐分、Cd/Pb/Cr/As、含水率、容重

### FactPestEvent / FactSpray
联动事实表，覆盖识别 → 防治 → 效果 → 抗药性回写

### FactHarvest / FactStorage
联通到 supply-chain 溯源

## 数据分层
- **ODS**：MCP 直采落地（IoT/遥感/气象/外部 API），保留原始字段
- **DWD**：清洗 + 维度对齐，事实表明细
- **DWS**：周/月/季 + 地块/村/县 聚合
- **ADS**：面向应用（资产地图、土壤健康地图、撂荒一张图）

## 技术栈建议
- 存储：PostgreSQL + PostGIS + DuckDB（轻量分析）/ ClickHouse（大规模时序）
- ETL：dbt + Airflow
- 元数据：DataHub（与知识图谱打通）
