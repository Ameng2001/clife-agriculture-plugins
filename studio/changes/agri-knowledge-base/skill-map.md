# Skill Map: agri-knowledge-base

> Role: core / 知识基座
> Traits: `stateful`, `kb-dependent`（本身就是 KB）

## Skills

| Skill | 说明 | 复杂度 | 依赖 |
|-------|------|--------|------|
| query-soil-knowledge | 查土壤健康判断标准 / 改良剂库 / 障碍诊断图谱 | M | — |
| query-crop-knowledge | 查作物品种参数 / 生育期 / 需水需肥曲线 | M | — |
| query-pest-knowledge | 查病虫草害识别图谱 / 防治方法库 | M | — |
| query-pesticide | 查农药登记 / 残留 / 抗药性 | M | — |
| query-meteorology | 查灾害性天气阈值 / 小气候特征 | S | — |
| ingest-knowledge | 录入/更新知识条目（HIL） | M | — |
| traverse-graph | 跨领域关联查询（土壤×作物×病虫害） | L | 全部查询 skill |

## 数据流
外部知识源（标准/文献/图谱）→ ingest-knowledge → 知识库 → query-* / traverse-graph → 其他 plugin

## Pipelines
single

## 配套
- `references/`：4 大子图谱（soil/crop/pest/meteorology）
- runtime workspace：`.agri-knowledge-base/`（向量索引 + 关系图）
