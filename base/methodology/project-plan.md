# 项目实施计划

> Platform: clife 数智农业行业大模型
> 总周期：24 周（6 个月）
> 团队：2 个核心 Track 并行 + 共享平台 Track

## 团队组成

| 角色 | 人数 | 职责 |
|------|-----|------|
| 项目经理 | 1 | 进度 / 风险 / 干系人 |
| 农艺与植保专家 | 1 | 知识库 + 决策规则 + runtime agent |
| 土壤健康专家 | 1 | 评估 + 改良方法库 + runtime agent |
| 数据工程师 | 2 | 数据管道 + 数仓 + ETL |
| ML 工程师 | 2 | 13 个子模型训练与部署 |
| 后端 / Plugin 工程师 | 3 | 10 个 plugin 实现 |
| 前端 / 应用 | 2 | AI 助农 App + 政务面板 |
| QA + DevOps | 1 | 测试 / CI / 上线 |

## Wave 计划

### Wave 1（W1-4）平台底座
- agri-knowledge-base：图谱落地（土壤+作物+病虫害+农药+气象）
- field-sensing：MCP 接入 + 植被指数 + 灾害预警
- 数据底座：PostgreSQL+PostGIS / Kafka / dbt
- 里程碑 M1：知识图谱可查询；天空地数据贯通可视化

### Wave 2（W5-12）三大模型核心 plugin
- soil-care（assess + improve 双流水线 + HIL）
- precision-fertigation（水肥一体闭环）
- pest-disease（warn + control + 合规校验）
- 里程碑 M2：3 类高优 hotspot（水肥/植保/土壤）端到端打通

### Wave 3（W11-18 与 W2 部分重叠）
- farmland-asset（资产/田长/撂荒）
- crop-growth（生育期 + 产量预测）
- farm-ops（派工 + 农机 + SOP）
- 里程碑 M3：从"决策"到"派工到验收"全闭环

### Wave 4（W17-24）产业链与治理
- supply-chain（seed/store-sell/trace 三流水线）
- rural-governance（人产地村政）
- 集成测试 + 安全审计 + 试点验收
- 里程碑 M4：试点县域上线 + 迎检材料就绪

## Gantt（Mermaid）

```mermaid
gantt
  title clife 数智农业平台 24 周实施
  dateFormat  YYYY-MM-DD
  axisFormat  W%V

  section W1 底座
  agri-knowledge-base    :a1, 2026-05-04, 4w
  field-sensing          :a2, 2026-05-04, 4w
  数据管道与数仓          :a3, 2026-05-04, 4w

  section W2 核心
  soil-care              :b1, after a1, 8w
  precision-fertigation  :b2, after a1, 8w
  pest-disease           :b3, after a1, 8w

  section W3 扩展
  farmland-asset         :c1, after a1, 6w
  crop-growth            :c2, after b1, 6w
  farm-ops               :c3, after b1, 6w

  section W4 产业治理
  supply-chain           :d1, after c3, 6w
  rural-governance       :d2, after c1, 6w

  section 集成
  集成测试 + 试点         :e1, 2026-09-21, 4w
```

## 风险与应对

| 风险 | 概率 | 影响 | 应对 |
|------|-----|------|------|
| 知识图谱冷启动慢 | 高 | 高 | 先用附件 30% 已有 + 标准库导入 + 增量回写 |
| 传感器/遥感数据接入碎片化 | 高 | 中 | 用 MCP 抽象 + 兜底缓存 + 降级响应 |
| HIL 审批拖累自动化 | 中 | 中 | 异常阈值精细化 + 信任级别动态调整 |
| 农户使用门槛 | 高 | 高 | "AI 助农 App" 极简交互 + 语音输入 |
| 政务数据合规 | 中 | 高 | 数据授权流程 + 最小化共享 + 审计 |

## 试点选址建议
选择 1 个高标准农田示范县 + 2 个不同主作物（粮 / 经济）地块，覆盖 1-3 万亩，便于 24 周内拿到改良/产量/合规三类指标。
