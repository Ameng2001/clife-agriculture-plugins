# 模块 1：知识与感知基座

## 包含 plugin
- `agri-knowledge-base` — 农业知识图谱
- `field-sensing` — 天空地多源感知

## 在大模型中的位置
两者构成"产业要素支撑层"——为上层三大模型提供**知识**与**实时数据**两条供给线。

## agri-knowledge-base
**Skills (7+1)**：query-soil/crop/pest/pesticide/meteorology · ingest-knowledge · traverse-graph · init-workspace

**知识来源**：
- 土壤健康判断标准、改良剂库、障碍诊断图谱
- 作物品种参数、生育期表、需水需肥曲线
- 病虫草害识别图谱 + 防治方法库
- 农药登记 / 残留 / 抗药性
- 灾害性天气阈值、小气候特征

**模型/工具依赖**：向量索引（Embedding）+ 关系图（Neo4j 兼容）

## field-sensing
**Skills (7+1)**：ingest-iot/rs/microweather · compute-vegetation-index · detect-anomaly · forecast-disaster · query-field-data · init-workspace

**数据源（MCP）**：
- iot-gateway（智能传感/网关）
- rs-provider（卫星 + 无人机）
- weather（气象 API）

**核心算法**：
- 植被指数：NDVI / NDRE / EVI / GNDVI
- 异常检测：时序基线 + 空间聚类
- 灾害预警：阈值 + 短临预报融合

## 与下游对接
| 下游 plugin | 消费什么 |
|------------|--------|
| soil-care | 评估时拉墒情/EC，改良时拉历史耕作 |
| precision-fertigation | 需水模型输入 ETc + 苗情 |
| crop-growth | 生育期/长势监测 |
| pest-disease | 图像识别 + 气象预测 |
| farmland-asset | 撂荒识别 |
