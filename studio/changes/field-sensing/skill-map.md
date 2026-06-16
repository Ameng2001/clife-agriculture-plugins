# Skill Map: field-sensing

> Role: core / 天空地多源感知
> Traits: `stateful`, `kb-dependent`

## Skills

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| ingest-iot-sensor | 接入土壤墒情/EC/温度/光照传感器 | M | MCP: iot-gateway |
| ingest-remote-sensing | 接入卫星/无人机遥感影像 | L | MCP: rs-provider |
| ingest-microweather | 接入田间微气象站 | S | MCP: weather |
| compute-vegetation-index | 计算 NDVI/NDRE/EVI 等指数 | M | ingest-rs |
| detect-anomaly | 长势/墒情异常区检测 | L | compute-vi, ingest-iot |
| forecast-disaster | 灾害性天气预警（霜冻/暴雨/干旱） | M | ingest-microweather, kb |
| query-field-data | 按地块/时间/指标查询融合数据 | S | 全部 ingest |

## 数据流
传感器/卫星/气象 → ingest-* → 时空数据底座 → compute/detect/forecast → 下游 plugin

## Pipelines
single

## MCP
- iot-gateway（智能传感/网关）
- rs-provider（遥感数据源）
- weather（气象 API）
