# 模块 2：土地治理（建管好农田）

> 对应 clife「数智农田大模型」+「藏粮于地」

## 包含 plugin
- `farmland-asset` — 农田资产管理
- `soil-care` — 土壤健康与改良闭环

## farmland-asset (6+1 skills)
- register-parcel：地块建档（坐标/权属/土质等级）
- manage-land-transfer (HIL)：土地流转合同
- detect-abandoned：撂荒识别
- assign-field-warden：田长任务
- plan-renovation (HIL)：综合整治方案
- generate-asset-map：资产地图/统计

**输出场景**（对应附件"数智农田创新场景"）：资产地图/统计/管理 · 田长地图/统计 · 灌溉地图 · 撂荒监测 · 长势监测 · 灾害预警 · 农机服务地图。

## soil-care (9+1 skills, multi-pipeline)

### Pipeline assess
plan-sampling → evaluate-health → diagnose-degradation

**4 维健康评估**（对应附件土壤健康图谱）：
- 物理：质地/结构/水分/温度/层厚障碍
- 化学：pH/有机质/大中微量元素/CEC/盐分/重金属
- 生物：微生物/酶活性/动物
- 时空：地理/类型/历史/气象关联

**诊断**：盐渍化 / 酸化 / 重金属 / 板结 / 退化

### Pipeline improve
generate-improvement-plan → review-improvement-plan (HIL) → dispatch-improvement → monitor-improvement → assess-effect → archive-case

**4 类改良策略**：
- 物理：深耕/深松/客土/排水洗盐/结构改良剂
- 化学：调酸/调碱/脱盐/养分平衡/钝化重金属
- 生物：有机物料/菌剂/生物炭/种植制度/蚯蚓
- 综合：合理灌溉/轮作休耕/生态沟渠/缓冲带

**改良评估指标**：土壤指标变化 + 作物响应 + 环境效益 + 经济效益

## 闭环价值
撂荒识别（farmland-asset）→ 4 维评估（soil-care.assess）→ 改良方案 HIL →派单（farm-ops）→ 复测达标 → 案例库回写（agri-knowledge-base）。
