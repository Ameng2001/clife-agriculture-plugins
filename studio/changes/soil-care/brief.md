# Brief: soil-care

## 定位
土壤健康评估（4 性质）+ 改良闭环（4 类改良）

## 角色
- core plugin under collection `clife-agriculture-plugins`
- traits: stateful,hil-gated,kb-dependent,multi-pipeline,expert-scoped

## 主要使用者
管理者 + 农技员（admin + agritech）

## 解决的核心 hotspot
参见 `studio/changes/smart-agriculture/event-storm.md` 中 hotspot 排名。

## 主要价值
- 承接附件中 clife 三大模型（数智农田/智慧种植/农事管理）的对应能力
- 与同 collection 中 7 个 core + 3 个 add-on plugin 协同形成闭环

## 关键技能
参见 `skill-map.md`。

## 知识依赖
通过 `agri-knowledge-base` 统一查询；不直接持有静态参考数据。

## 集成
- MCP: 见 skill-map 中 MCP 标记
- 上下游 plugin: 见 skill-map 中依赖列
