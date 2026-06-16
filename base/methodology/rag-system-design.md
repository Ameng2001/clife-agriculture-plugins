# RAG 检索系统设计

## 定位
为 plugin 中**自由问答 / 决策推荐 / 报告生成**类 skill 提供检索增强能力。底层数据来自 `agri-knowledge-base`。

## 三类检索通道

### 1. 结构化图谱检索（Graph RAG）
- 用于：用药合规、改良方案选型、补贴匹配
- 路径：实体抽取 → 子图遍历 → 约束求解 → 候选返回
- 例：`pest-disease.generate-control-plan` 调"作物 + 病害 → 候选农药 + 安全间隔"

### 2. 向量检索（Vector RAG）
- 用于：开放领域问答（农户/农技员问答）、文献摘录
- 数据：标准/手册/教材/政策法规/历史案例
- 索引：分块 → embedding → pgvector / Milvus
- 重排：BGE-Reranker

### 3. 混合检索（Hybrid）
- 默认通道：先图谱定位实体与约束，再向量检索详细文档片段
- 适合：决策类回答（"我家地块该怎么改良"）

## 与 plugin 的接口

| 调用方 skill | 通道 | 用途 |
|------------|------|------|
| pest-disease.validate-pesticide | Graph | 合规校验 |
| pest-disease.generate-control-plan | Graph + Vector | 防治方案 |
| soil-care.generate-improvement-plan | Graph + Vector | 改良方案 |
| precision-fertigation.compute-* | Graph | 曲线参数 |
| crop-growth.recommend-cultivation | Graph + Vector | 品种推荐 |
| rural-governance.match-subsidy | Graph | 政策匹配 |
| 全部 | Vector | "AI 助农"式问答 |

## 质量保障
- **来源可追溯**：每条回答附知识来源 + 文档段
- **专家可纠偏**：runtime expert agent（土壤/农艺/植保/治理）在 HIL 链路中复核
- **持续学习**：用户/专家纠偏通过 `agri-knowledge-base.ingest-knowledge` 回写

## 离线/在线
- 在线：低延迟（< 1s）查询接口
- 离线：批量回答生成（农事日报/督查报告）
