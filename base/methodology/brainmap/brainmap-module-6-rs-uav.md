# 模块 6：遥感专项 + 无人机智能农场

> 跨越"天-空"两层，与"地"层（field-sensing）共同形成立体感知

## 包含 plugin
- `remote-sensing` — 卫星 + 无人机多源影像深度反演
- `drone-smart-farm` — 无人机端到端任务（飞防/飞播/巡田/测绘/机群协同）

## remote-sensing（11+1 skills）

### 数据层
- ingest-satellite-imagery（Sentinel-2 / GF / Landsat / 高分）
- ingest-uav-imagery（多光谱 / RGB / 激光雷达）
- preprocess-imagery（辐射定标 / 大气校正 / 几何配准 / 镶嵌）
- archive-imagery（影像档案 + 元数据）

### 算法层
- compute-advanced-indices（NDVI/NDRE/EVI/SAVI/LAI/红边/水分指数）
- classify-crop-type（地块级 + 像元级，多时相方法）
- detect-landuse-change（耕地非农化/非粮化）
- estimate-biomass（生物量 / LAI / 叶绿素）
- invert-soil-moisture（遥感反演墒情 + 地面校准）
- detect-spectral-stress（光谱胁迫 — 病害/缺素/水分）

### 应用层
- generate-thematic-map（长势 / 灌溉 / 植保 / 退化 专题图）

### 与下游回流
| 下游 plugin | 接收的产品 |
|------------|-----------|
| farmland-asset | 撂荒识别 + 地类变更证据 |
| crop-growth | LAI / 生物量 / 长势曲线 |
| pest-disease | 早期光谱胁迫 → 提前预警 |
| precision-fertigation | 长势变量 → 处方图 |
| soil-care | 盐渍化 / 退化遥感识别 |

## drone-smart-farm（17+1 skills, multi-pipeline）

### Pipeline mission-plan（5）
- plan-flight-mission（栅格/折返/三维避障航线）
- optimize-flight-mission（多机/多任务）
- approve-flight-mission **(HIL)**（大型/夜间/管控区）
- check-airspace（民航/低空合规）
- check-weather-window（风速/温度/能见度）

### Pipeline execute（7）
- dispatch-uav-fleet（机群调度）
- execute-aerial-spray（精准飞防 + 变量喷洒）
- execute-aerial-seeding（飞播）
- execute-aerial-survey（巡田航拍）
- execute-aerial-mapping（正射影像 + 三维测绘）
- monitor-flight-status（实时遥测）
- handle-emergency（失联/低电/侵入应急）

### Pipeline post-mission（4）
- collect-mission-receipt（亩数/药量/航迹）
- analyze-mission-result（影像 → 处方图/缺苗图/灾损图）
- maintain-uav-fleet（电池/桨叶/校准）
- coordinate-ground-machinery（飞前/飞后衔接地面农机）

## 跨域闭环（关键链路）

### 病虫害飞防闭环（48h）
pest-disease.forecast → drone-smart-farm.plan-flight-mission → check-airspace + weather-window → approve (HIL) → dispatch-fleet → execute-aerial-spray → collect-receipt → 3-7d 后 remote-sensing.detect-spectral-stress 复查 → pest-disease.evaluate-effect

### 撂荒识别 + 复耕飞播
remote-sensing.detect-landuse-change → farmland-asset.detect-abandoned → soil-care.improve → drone-smart-farm.execute-aerial-seeding → crop-growth.monitor-vigor

### 高标准农田一张图
remote-sensing.generate-thematic-map（长势/灌溉/植保/退化）→ farmland-asset.generate-asset-map → rural-governance.generate-governance-report
