# Skill Map: remote-sensing

> Role: core / 遥感专项（区别于 field-sensing 的底层数据汇聚，聚焦深度遥感建模）
> Traits: `stateful`, `kb-dependent`, `expert-scoped`

## Skills

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| ingest-satellite-imagery | 接入 Sentinel-2 / GF / Landsat / 高分多源卫星影像 | M | MCP: rs-provider |
| ingest-uav-imagery | 接入无人机多光谱/RGB/激光雷达影像 | M | drone-smart-farm |
| preprocess-imagery | 辐射定标 / 大气校正 / 几何配准 / 镶嵌 | L | — |
| compute-advanced-indices | NDVI/NDRE/EVI/SAVI/LAI/红边/水分指数 | M | preprocess |
| classify-crop-type | 作物分类（地块级/像元级） | L | kb |
| detect-landuse-change | 地类变更检测（耕地"非农化/非粮化"） | L | 多期影像 |
| estimate-biomass | 生物量/LAI/叶绿素估算 | L | kb |
| invert-soil-moisture | 遥感反演土壤墒情 | L | field-sensing 校准点 |
| detect-spectral-stress | 光谱胁迫识别（病害/缺素/水分） | L | kb |
| generate-thematic-map | 专题图（长势/灌溉/植保/退化） | M | indices |
| archive-imagery | 影像档案与元数据管理 | S | — |
| init-workspace | 初始化 .remote-sensing/ | S | — |

## Pipelines
single（影像入库 → 预处理 → 反演/分类 → 专题图 → 推送下游）

## 与其他 plugin 关系
- **field-sensing**：底层 ingest（含遥感）→ remote-sensing 做深度反演 → 回流融合产品
- **farmland-asset**：撂荒识别基于 detect-landuse-change
- **crop-growth**：长势/产量预测使用 LAI/biomass 反演
- **pest-disease**：spectral-stress 早期预警
- **soil-care**：盐渍化/退化遥感识别
