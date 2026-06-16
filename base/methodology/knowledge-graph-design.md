# 知识图谱设计

> 落地于 `agri-knowledge-base` plugin

## 顶层本体

```
Crop ─[grows_on]─ Soil
Crop ─[has_phenology]─ PhenologyStage
Crop ─[susceptible_to]─ Pest
Crop ─[needs]─ NutrientCurve / WaterCurve
Pest ─[treated_by]─ Pesticide
Pesticide ─[forbidden_on]─ Crop
Soil ─[has_property]─ {Physical, Chemical, Biological, Spatiotemporal}
Soil ─[suffers_from]─ Degradation
Degradation ─[treated_by]─ ImprovementMethod
ImprovementMethod ─[uses]─ Material（改良剂/菌剂/生物炭…）
Parcel ─[has_soil]─ Soil
Parcel ─[grows]─ Crop
Region ─[has_climate]─ ClimateProfile
```

## 4 大子图

### 1. 土壤子图（来自附件土壤健康图谱）
- 节点：物理性质 / 化学性质 / 生物性质 / 时空属性 / 退化类型 / 改良方法 / 改良材料 / 标准 / 诊断指标
- 关键关系：`pH < X → 调酸` / `Cd > Y → 钝化重金属` / `板结 → 深松 + 有机物料`

### 2. 作物子图
- 粮食 / 经济 / 饲料-绿肥 三大类
- 每作物：品种 → 生育期 → {需水曲线, 需肥曲线, 易感病虫害, 收获标志}

### 3. 病虫害-农药子图
- 病虫草害 → 识别特征 → 阈值 → 防治方法库
- 农药 → 登记号 → 有效成分 → 安全间隔 → 最大残留 → 禁用清单 → 抗药性等级
- 关键约束：`Pesticide.MRL < threshold AND not in Forbidden(Crop, Stage)`

### 4. 气象-灾害子图
- 灾害性天气类型（霜冻/暴雨/干旱/台风/冰雹）→ 阈值 → 受影响作物 → 应对措施

### 5. 遥感影像知识子图
- 节点：传感器（Sentinel-2/GF/Landsat/UAV-Multispec/LiDAR）→ 波段 → 时空分辨率 → 适用产品（NDVI/LAI/SoilMoisture…）
- 关系：`Sensor.has_band → SpectralIndex.depends_on / Product.derived_from`
- 用途：在 `remote-sensing.compute-advanced-indices` 与 `classify-crop-type` 中作为参数选择参考

### 6. 无人机作业知识子图
- 节点：机型 → 载荷 → 续航 → 喷头/雾化粒径 / 飞防药剂适配 → 空域类型 → 气象阈值（风速/温度/能见度）
- 关系：`UAV.carries → Payload.compatible_with → Pesticide`、`Mission.requires → AirspaceClearance`、`Mission.constrained_by → WeatherWindow`
- 用途：在 `drone-smart-farm.plan-flight-mission / aerial-spray` 中提供合规与适配判定

## 构建策略

| 阶段 | 来源 | 量级 |
|------|------|------|
| 冷启动 | 国家/行业标准 + 教材/手册 | ~30%（与附件"已有 30%"一致）|
| 第一期 | 附件中知识图谱完整建模 | 70% |
| 持续 | 案例回写（soil-care.archive-case / pest-disease.update-resistance） | 增量 |

## 存储与查询
- 图存储：Neo4j 兼容（或 NebulaGraph）
- 向量索引：开放领域问答（pgvector 或 Milvus）
- 双索引联动：先图谱定位，再向量检索文档片段，喂给 RAG

## 与 plugin 接口
所有查询必经 `agri-knowledge-base` 的 7 个 query-* skill；写入只能通过 `ingest-knowledge` (HIL)。
