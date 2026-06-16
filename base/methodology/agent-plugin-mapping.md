# Agent × Plugin 映射

> Date: 2026-04-27

## 架构图

```mermaid
graph TB
  subgraph 用户与三农
    U1[种植大户 grower]
    U2[农技员 agritech]
    U3[管理者 admin]
  end

  subgraph Agent 层
    A1[农艺与植保 Agent]
    A2[土壤健康 Agent]
    A3[产业治理 Agent]
    A4[农事调度 Agent]
  end

  subgraph Core Plugins
    P1[agri-knowledge-base]
    P2[field-sensing]
    P3[farmland-asset]
    P4[soil-care]
    P5[precision-fertigation]
    P6[crop-growth]
    P7[pest-disease]
  end

  subgraph Add-on Plugins
    P8[farm-ops]
    P9[supply-chain]
    P10[rural-governance]
  end

  U1 --> A1
  U2 --> A1 & A4
  U3 --> A2 & A3

  A1 --> P5 & P6 & P7
  A2 --> P3 & P4
  A3 --> P9 & P10
  A4 --> P8

  P3 & P4 & P5 & P6 & P7 --> P1 & P2
  P8 --> P4 & P5 & P7
  P9 --> P8 & P1
  P10 --> P3 & P9
```

## Agent 阵容（46 个 runtime agent）

按 plugin 划分的专家组：

### 知识基座（3）— agri-knowledge-base
- **ontology-architect** 本体架构师：维护图谱 schema 一致性
- **knowledge-curator** 知识审编员：审核录入条目质量与冲突
- **standards-librarian** 标准与法规馆员：追踪国标/行标/政策更新

### 感知与监测（3）— field-sensing
- **remote-sensing-analyst** 遥感分析师：影像解读 + 植被指数校准
- **iot-data-engineer** IoT 数据工程师：传感器质量 + 边缘预处理
- **agro-meteorologist** 农业气象学家：灾害性天气研判

### 农田资产（3）— farmland-asset
- **cadastre-officer** 地籍与产权专员：建档/流转合法性
- **land-use-planner** 土地利用规划师：耕地保护/高标准农田/整治
- **abandonment-investigator** 撂荒治理调查员：成因判定 + 治理路径

### 土壤治理（5）— soil-care
- **soil-physicist** 土壤物理学家：质地/结构/水分/层厚障碍
- **soil-chemist** 土壤化学家：pH/有机质/养分/重金属/盐分
- **soil-microbiologist** 土壤微生物学家：菌剂/生物炭/蚯蚓
- **soil-remediation-expert** 综合改良专家：跨域权衡成本/风险
- **soil-sampling-supervisor** 采样规范监督员：网格/深度/制备

### 精准水肥（3）— precision-fertigation
- **agronomy-expert** 农艺专家：生育期与水肥决策合理性
- **irrigation-engineer** 灌溉工程师：滴/喷/沟/漫 + 设备能力
- **fertilization-strategist** 施肥策略师：测土配方 + 苗情修正

### 作物生长（4）— crop-growth
- **crop-physiologist** 作物生理学家：源库关系 + 模型修正
- **variety-breeding-expert** 品种育种专家：抗性 + 区域适应
- **yield-forecaster** 产量预测分析师：残差校准
- **harvest-quality-judge** 收获品质判定专家：采收期 + 采后

### 病虫草害（4）— pest-disease
- **plant-pathologist** 植物病理学家：病害诊断
- **entomologist** 昆虫学家：虫害与天敌系统
- **weed-scientist** 杂草科学家：综合除草策略
- **pesticide-compliance-officer** 农药合规官（HIL 把关）

### 农事运营（3）— farm-ops
- **agri-machinery-dispatcher** 农机调度员
- **drone-spray-operator** 飞防作业专家
- **sop-auditor** SOP 合规审计员

### 全产业链（4）— supply-chain
- **seed-industry-analyst** 种业分析师
- **cold-chain-monitor** 冷链监控专家
- **market-price-analyst** 市场价格分析师
- **traceability-auditor** 溯源审计员

### 三农治理（4）— rural-governance
- **rural-policy-expert** 三农治理专家
- **subsidy-matchmaker** 补贴匹配专员
- **village-affairs-coordinator** 村务协调员
- **rural-vitalization-strategist** 乡村振兴战略师

### 遥感专项（5）— remote-sensing
- **satellite-rs-specialist** 卫星遥感专家：Sentinel-2/Landsat/GF/高分时序
- **uav-rs-specialist** 无人机遥感专家：多光谱/RGB/激光雷达
- **spectral-analyst** 光谱分析师：冠层光谱响应机理
- **geospatial-analyst** 地理空间分析师：GIS 叠加 + 制图
- **crop-classification-expert** 作物分类专家：多时相方法 + 训练样本

### 无人机智能农场（5）— drone-smart-farm
- **flight-mission-planner** 飞行任务规划师：航线/避障/续航
- **aerial-spray-strategist** 飞防作业策略师：药剂/雾化/风窗/变量
- **uav-mapping-expert** 无人机测绘专家：正射/三维/RTK
- **swarm-coordinator** 机群协同调度员：多机协同/避撞
- **uav-maintenance-engineer** 无人机运维工程师：保养/故障/电池

## Skill 覆盖矩阵（精简版）

| Plugin | Skills | HIL Skills | KB 依赖 | Runtime Expert |
|--------|--------|-----------|---------|---------------|
| agri-knowledge-base | 7 | 1 | self | — |
| field-sensing | 7 | 0 | ✅ | — |
| farmland-asset | 6 | 2 | ⚪ | — |
| soil-care | 9 | 1 | ✅ | soil-expert |
| precision-fertigation | 8 | 1 | ✅ | agronomy-expert |
| crop-growth | 6 | 0 | ✅ | agronomy-expert |
| pest-disease | 8 | 1 | ✅ | plant-protection-expert |
| farm-ops | 6 | 1 | ⚪ | — |
| supply-chain | 9 | 0 | ✅ | — |
| rural-governance | 6 | 2 | ⚪ | rural-policy-expert |

## 跨域协作链路（Top 5）

1. **撂荒治理**：farmland-asset.detect-abandoned → soil-care.assess → improve → farm-ops → 复测 → asset-map 更新
2. **春耕水肥决策**：crop-growth.detect-phenology → precision-fertigation.compute-* → approve → dispatch → monitor
3. **病虫害响应**：pest-disease.forecast → diagnose → control-plan → validate (HIL) → farm-ops.dispatch-machinery → evaluate-effect
4. **溯源闭环**：farm-ops.collect-receipt + soil-care + pest-disease → supply-chain.generate-trace-code → query-traceability
5. **政府决策支持**：farmland-asset + supply-chain + farmer-profile → rural-governance.support-policy-decision

## 实施优先级

| Wave | Plugins | 持续时间 |
|------|---------|---------|
| W1 | agri-knowledge-base, field-sensing | 4 周 |
| W2 | soil-care, precision-fertigation, pest-disease | 8 周 |
| W3 | farmland-asset, crop-growth, farm-ops | 6 周 |
| W4 | supply-chain, rural-governance | 6 周 |
